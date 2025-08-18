import { RegisterFormSchema } from "@/schemas/auth/register";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { SignJWT } from "jose";

export async function POST(req: NextRequest) {
    let body;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json(
            {
                status: "failed",
                error_message: "بدنه درخواست باید JSON باشد!",
            },
            { status: 400 }
        );
    }

    const validation = RegisterFormSchema.safeParse(body);
    if (!validation.success) {
        return NextResponse.json(
            {
                status: "failed",
                form_errors: validation.error.flatten().fieldErrors,
            },
            { status: 400 }
        );
    }

    const { email, password } = validation.data;

    /* Check if user exists */
    const existingUser = await prisma.user.findFirst({
        where: { OR: [{ email }] },
        include: { userrole: { include: { role: true } } },
    });
    if (existingUser) {
        return NextResponse.json(
            {
                status: "failed",
                error_message: "ایمیل قبلاً ثبت شده است!",
            },
            { status: 409 }
        );
    }

    /* Validate default role */
    const defaultRole = await prisma.role.findUnique({
        where: { name: "subscriber_free" },
    });
    if (!defaultRole) {
        return NextResponse.json(
            { status: "failed", error_message: "نقش پیش‌فرض یافت نشد!" },
            { status: 500 }
        );
    }

    /* Hash the password */
    const hashedPassword = await bcrypt.hash(password, 15);

    /* Create user with auth provider, default role, and empty profile */
    let newUser;
    try {
        newUser = await prisma.$transaction(async (tx) => {
            return tx.user.create({
                data: {
                    email,
                    userauthprovider: {
                        create: {
                            provider: "email",
                            password_hash: hashedPassword,
                        },
                    },
                    userrole: {
                        create: {
                            role: { connect: { name: "subscriber_free" } },
                        },
                    },
                    userprofile: { create: {} },
                },
                include: {
                    userrole: { include: { role: true } },
                    userprofile: true,
                },
            });
        });
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            {
                status: "failed",
                error_message: "خطا در ثبت نام کاربر!",
            },
            { status: 500 }
        );
    }

    /* Generate JWT */
    let token;
    try {
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined");
        }
        token = await new SignJWT({
            userId: newUser.id,
            role: newUser.userrole[0]?.role.name,
        })
            .setProtectedHeader({ alg: "HS256" })
            .setExpirationTime("7d")
            .sign(new TextEncoder().encode(process.env.JWT_SECRET));
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { status: "failed", error_message: "خطا در تولید توکن!" },
            { status: 500 }
        );
    }

    /* Create response and set cookie */
    const response = NextResponse.json({
        status: "success",
        message: "کاربر با موفقیت ثبت شد",
        token,
        user: {
            id: newUser.id,
            email: newUser.email,
            username: newUser.username,
            role: newUser.userrole[0]?.role.name,
        },
    });

    response.cookies.set({
        name: "auth_token",
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
        path: "/",
    });

    return response;
}
