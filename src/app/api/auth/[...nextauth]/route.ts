import NextAuth, { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
    interface User extends DefaultUser {
        id: string;
        role: string;
        workspace_id: string;
        emailVerified?: Date | null;
        email?: string | null;
        name?: string | null;
        image?: string | null;
    }

    interface Session {
        user: {
            id: string;
            role: string;
            workspace_id: string;
            image?: string | null;
            email?: string | null;
            name?: string | null;
            emailVerified?: Date | null;
        } & DefaultSession["user"];
    }
}

import { prisma as db } from "@/lib/db";
import bcrypt from "bcryptjs";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { v4 as uuidv4 } from "uuid";

const sanitizeString = (input: string | null | undefined): string => {
    if (!input) return "";
    return input.replace(/[^\x20-\x7E]/g, "").trim() || "Unknown";
};

export const authOptions = {
    adapter: PrismaAdapter(db),
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                console.log("Authorize called with:", credentials);

                if (!credentials?.email || !credentials?.password) {
                    console.log("Missing email or password");
                    return null;
                }

                const email = credentials.email.trim().toLowerCase();

                const user = await db.user.findUnique({
                    where: { email },
                    include: {
                        user_role: { include: { role: true } },
                        user_profile: true,
                    },
                });

                if (!user || !user.hashedPassword) {
                    console.log("User not found or no password hash:", email);
                    return null;
                }

                const isValid = await bcrypt.compare(
                    credentials.password,
                    user.hashedPassword
                );
                if (!isValid) {
                    console.log("Invalid password for user:", email);
                    return null;
                }

                const roleName = user.user_role[0]?.role?.name || "user";

                const safeUser = {
                    id: user.id,
                    email: user.email || null,
                    name:
                        user.name ||
                        `${user.user_profile?.first_name || ""} ${
                            user.user_profile?.last_name || ""
                        }`.trim() ||
                        user.username ||
                        null,
                    role: roleName,
                    image: user.image || user.user_profile?.profile_picture_url || null,
                    workspace_id: user.workspace_id,
                    emailVerified: user.emailVerified || null,
                };

                console.log("Authorization successful:", safeUser);
                return safeUser;
            },
        }),

        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            profile(profile) {
                return {
                    id: profile.sub,
                    name: sanitizeString(profile.name) || null,
                    email: profile.email || null,
                    image: profile.picture || null,
                    role: "user",
                    emailVerified: profile.email_verified ? new Date() : null,
                    workspace_id: "",
                };
            },
        }),

        GitHubProvider({
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
            profile(profile) {
                return {
                    id: profile.id.toString(),
                    name: sanitizeString(profile.name || profile.login) || null,
                    email: profile.email || null,
                    image: profile.avatar_url || null,
                    role: "user",
                    emailVerified: profile.email ? new Date() : null,
                    workspace_id: "",
                };
            },
        }),
    ],

    session: {
        strategy: "jwt",
    },

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = user.role;
                token.workspace_id = user.workspace_id;
                token.email = user.email || null;
                token.name = user.name || null;
                token.image = user.image || null;
                token.emailVerified = user.emailVerified || null;
            }
            console.log("JWT callback:", token); // Debug log
            return token;
        },

        async session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.id as string;
                session.user.role = token.role as string;
                session.user.workspace_id = token.workspace_id as string;
                session.user.email = token.email as string | null;
                session.user.name = token.name as string | null;
                session.user.image = token.image as string | null;
                session.user.emailVerified = token.emailVerified as Date | null;
            }
            console.log("Session callback:", session); // Debug log
            return session;
        },

        async signIn({ user, account }) {
            if (!user.email) {
                console.error("Sign-in failed: No email provided");
                return "/auth/error?error=NoEmail";
            }

            try {
                console.log("SignIn user input:", user); // Debug log

                const existingAccount = await db.account.findUnique({
                    where: {
                        provider_providerAccountId: {
                            provider: account?.provider || "unknown",
                            providerAccountId: account?.providerAccountId || user.id,
                        },
                    },
                });

                if (existingAccount) {
                    const existingUser = await db.user.findUnique({
                        where: { id: existingAccount.userId },
                        include: { user_role: { include: { role: true } }, user_profile: true },
                    });
                    if (existingUser) {
                        user.id = existingUser.id;
                        user.role = existingUser.user_role[0]?.role?.name || "user";
                        user.workspace_id = existingUser.workspace_id;
                        user.email = existingUser.email || user.email || null;
                        user.name = existingUser.name || user.name || null;
                        user.image = existingUser.image || user.image || null;
                        user.emailVerified = existingUser.emailVerified || user.emailVerified || null;
                        console.log("Existing account sign-in:", user); // Debug log
                        return true;
                    }
                    console.error("User not found for existing account");
                    return "/auth/error?error=UserNotFound";
                }

                const existingUser = await db.user.findUnique({
                    where: { email: user.email },
                    include: {
                        user_role: { include: { role: true } },
                        user_profile: true,
                    },
                });

                if (existingUser) {
                    await db.account.create({
                        data: {
                            userId: existingUser.id,
                            type: account?.type || "oauth",
                            provider: account?.provider || "unknown",
                            providerAccountId: account?.providerAccountId || user.id,
                            refresh_token: account?.refresh_token,
                            access_token: account?.access_token,
                            expires_at: account?.expires_at,
                            token_type: account?.token_type,
                            scope: account?.scope,
                            id_token: account?.id_token,
                            session_state: account?.session_state,
                            workspace_id: existingUser.workspace_id,
                        },
                    });

                    user.id = existingUser.id;
                    user.role = existingUser.user_role[0]?.role?.name || "user";
                    user.workspace_id = existingUser.workspace_id;
                    user.email = existingUser.email || user.email || null;
                    user.name = existingUser.name || user.name || null;
                    user.image = existingUser.image || user.image || null;
                    user.emailVerified = existingUser.emailVerified || user.emailVerified || null;
                    console.log("Linked account sign-in:", user); // Debug log
                    return true;
                }

                const newUser = await db.$transaction(
                    async (tx) => {
                        const workspace = await tx.workspace.create({
                            data: {
                                name: sanitizeString(
                                    `${user.name || "User"}'s Workspace`
                                ),
                                description: sanitizeString(
                                    `Personal workspace of ${
                                        user.name || "User"
                                    }`
                                ),
                            },
                        });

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
                                    description:
                                        "Default role for free subscribers",
                                },
                            });
                        }

                        let taskResource = await tx.resource.findFirst({
                            where: {
                                name: "task",
                                workspace_id: workspace.id,
                            },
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

                        const permissionsData = [
                            {
                                action: "create",
                                resource_id: taskResource.id,
                            },
                            {
                                action: "view",
                                resource_id: taskResource.id,
                            },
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

                            const rolePermission =
                                await tx.role_permission.findFirst({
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

                        let freeSubscriptionPlan =
                            await tx.subscription_plan.findFirst({
                                where: {
                                    name: "free",
                                    workspace_id: workspace.id,
                                },
                            });
                        if (!freeSubscriptionPlan) {
                            freeSubscriptionPlan =
                                await tx.subscription_plan.create({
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

                        const nameParts = sanitizeString(
                            user.name || "User"
                        ).split(" ");
                        const firstName = nameParts[0] || "User";
                        const lastName = nameParts.slice(1).join(" ") || "";

                        const createdUser = await tx.user.create({
                            data: {
                                email: user.email || null,
                                name: sanitizeString(user.name) || null,
                                image: user.image || null,
                                emailVerified: user.emailVerified || null,
                                status: "active",
                                workspace_id: workspace.id,
                                accounts: {
                                    create: {
                                        type: account?.type || "oauth",
                                        provider:
                                            account?.provider || "unknown",
                                        providerAccountId:
                                            account?.providerAccountId ||
                                            user.id,
                                        workspace_id: workspace.id,
                                    },
                                },
                                user_profile: {
                                    create: {
                                        first_name: firstName,
                                        last_name: lastName,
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
                            },
                        });

                        await tx.workspace.update({
                            where: { id: workspace.id },
                            data: { owner_id: createdUser.id },
                        });

                        await tx.subscription.create({
                            data: {
                                user_id: createdUser.id,
                                subscription_plan_id:
                                    freeSubscriptionPlan.id,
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

                        return createdUser;
                    },
                    { maxWait: 15000, timeout: 15000 }
                );

                user.id = newUser.id;
                user.role = newUser.user_role[0]?.role?.name || "user";
                user.workspace_id = newUser.workspace_id;
                user.email = newUser.email || user.email || null;
                user.name = newUser.name || user.name || null;
                user.image = newUser.image || user.image || null;
                user.emailVerified = newUser.emailVerified || user.emailVerified || null;
                console.log("New user sign-in:", user); // Debug log
                return true;
            } catch (error) {
                console.error("Sign-in error:", error);
                return `/auth/error?error=SignInFailed&message=${encodeURIComponent(
                    "خطای سرور در ورود با OAuth رخ داده است"
                )}`;
            }
        },
    },

    pages: {
        error: "/auth/error",
    },

    debug: true,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
