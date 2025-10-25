import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hash } from "bcrypt";
import { RegisterFormSchema as RegisterSchema } from "@/schemas/auth/register";

export async function POST(req: NextRequest) {
    // Parse request body
    let body;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json(
            { status: "failed", error: "بدنه درخواست باید JSON باشد" },
            { status: 400 }
        );
    }

    // Validate input
    const parsed = RegisterSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            { status: "failed", error: parsed.error.format() },
            { status: 400 }
        );
    }

    const { email, password, first_name, last_name } = parsed.data;

    // Check if user exists (global email uniqueness assumed)
    try {
        const existingUser = await prisma.user.findFirst({
            where: { email },
        });
        if (existingUser) {
            return NextResponse.json(
                {
                    status: "failed",
                    error: "کاربری با این ایمیل قبلاً ثبت شده است",
                },
                { status: 400 }
            );
        }
    } catch (err) {
        console.error("Error checking existing user:", err);
        return NextResponse.json(
            { status: "failed", error: "خطا در بررسی ایمیل کاربر" },
            { status: 500 }
        );
    }

    // Hash password
    const hashedPassword = await hash(password, 10);

    try {
        const result = await prisma.$transaction(
            async (tx) => {
                // 1️⃣ Create workspace first (no owner yet)
                const workspaceName = `${first_name} ${last_name}'s Workspace`;
                const workspace = await tx.workspace.create({
                    data: {
                        name: workspaceName,
                        description: `Personal workspace of ${first_name} ${last_name}`,
                    },
                });

                // 2️⃣ Prepare default role/resource/subscription (same as before)
                let defaultRole = await tx.role.findFirst({
                    where: {
                        name: "subscriber_free",
                        workspace_id: workspace.id,
                    },
                });
                if (!defaultRole) {
                    defaultRole = await tx.role.create({
                        data: {
                            name: "subscriber_free",
                            workspace_id: workspace.id,
                            description: "Default role for free subscribers",
                        },
                    });
                }

                let taskResource = await tx.resource.findFirst({
                    where: { name: "task", workspace_id: workspace.id },
                });
                if (!taskResource) {
                    taskResource = await tx.resource.create({
                        data: {
                            name: "task",
                            type: "entity",
                            workspace_id: workspace.id,
                        },
                    });
                }

                // default permissions
                const permissionsData = [
                    { action: "create", resource_id: taskResource.id },
                    { action: "view", resource_id: taskResource.id },
                ];
                for (const perm of permissionsData) {
                    let permission = await tx.permission.findFirst({
                        where: {
                            action: perm.action,
                            resource_id: perm.resource_id,
                            workspace_id: workspace.id,
                        },
                    });
                    if (!permission) {
                        permission = await tx.permission.create({
                            data: {
                                action: perm.action,
                                resource_id: perm.resource_id,
                                workspace_id: workspace.id,
                            },
                        });
                    }
                    // assign to role
                    const rolePermission = await tx.role_permission.findFirst({
                        where: {
                            role_id: defaultRole.id,
                            permission_id: permission.id,
                            workspace_id: workspace.id,
                        },
                    });
                    if (!rolePermission) {
                        await tx.role_permission.create({
                            data: {
                                role_id: defaultRole.id,
                                permission_id: permission.id,
                                workspace_id: workspace.id,
                            },
                        });
                    }
                }

                let freeSubscriptionPlan = await tx.subscription_plan.findFirst(
                    {
                        where: { name: "free", workspace_id: workspace.id },
                    }
                );
                if (!freeSubscriptionPlan) {
                    freeSubscriptionPlan = await tx.subscription_plan.create({
                        data: {
                            name: "free",
                            price: 0,
                            duration_days: 30,
                            max_projects: 5,
                            max_team_members: 1,
                            max_storage_mb: 500,
                            max_tasks: 500,
                            features: {},
                            workspace_id: workspace.id,
                        },
                    });
                }

                // 3️⃣ Create user + account + profile + role
                const user = await tx.user.create({
                    data: {
                        email,
                        hashedPassword, // Changed: Use hashedPassword field instead of user_auth
                        name: `${first_name} ${last_name}`, // Changed: Set name for NextAuth compatibility
                        is_verified: false,
                        status: "pending",
                        workspace_id: workspace.id,
                        accounts: { // Changed: Use accounts relation instead of user_auth
                            create: {
                                type: "credentials",
                                provider: "email",
                                providerAccountId: email, // Use email as providerAccountId for credentials
                                workspace_id: workspace.id,
                            },
                        },
                        user_profile: {
                            create: {
                                first_name,
                                last_name,
                                workspace_id: workspace.id,
                            },
                        },
                        user_role: {
                            create: {
                                role_id: defaultRole.id,
                                workspace_id: workspace.id,
                            },
                        },
                    },
                    include: {
                        user_role: { include: { role: true } },
                        user_profile: true,
                    },
                });

                // 4️⃣ Update workspace owner_id to this new user
                await tx.workspace.update({
                    where: { id: workspace.id },
                    data: { owner_id: user.id },
                });

                // 5️⃣ Create subscription for user
                await tx.subscription.create({
                    data: {
                        user_id: user.id,
                        subscription_plan_id: freeSubscriptionPlan.id,
                        status: "active",
                        start_date: new Date(),
                        end_date: new Date(
                            new Date().setDate(
                                new Date().getDate() +
                                    freeSubscriptionPlan.duration_days
                            )
                        ),
                        auto_renew: false,
                        workspace_id: workspace.id,
                    },
                });

                return { user, workspace_id: workspace.id };
            },
            { maxWait: 10000, timeout: 10000 }
        );

        // Return user data for frontend to handle signIn with NextAuth
        return NextResponse.json(
            {
                status: "success",
                message: "کاربر با موفقیت ثبت شد",
                user: {
                    id: result.user.id,
                    email: result.user.email,
                    name: result.user.name, // Changed: Return name instead of first_name/last_name separately
                    role: result.user.user_role[0]?.role.name,
                    workspace_id: result.workspace_id,
                },
            },
            { status: 201 }
        );
    } catch (err) {
        console.error("Registration error:", err);
        return NextResponse.json(
            { status: "failed", error: "خطای سرور رخ داده است" },
            { status: 500 }
        );
    }
}
