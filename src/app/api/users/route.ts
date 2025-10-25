import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        const users = await prisma.user.findMany();

        if (users.length <= 0) {
            return NextResponse.json(
                {
                    status: "failed",
                    error_message: "هیچ کاربری برای نمایش وجود ندارد!",
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            status: "success",
            users,
        });
    } catch {
        return NextResponse.json(
            {
                status: "failed",
                error_message: "error while fetching users!",
            },
            { status: 500 }
        );
    }
}
