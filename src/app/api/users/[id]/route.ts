import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    let user;
    try {
        user = await prisma.user.findUnique({
            where: {
                id: params.id,
            },
            include: {
                usersubscription: {
                    include: {
                        subscriptionplan: true,
                        subscriptionpayment: true,
                    },
                },
            },
        });

        if (!user) {
            return NextResponse.json(
                {
                    status: "failed",
                    error_message: "user not Found!",
                },
                { status: 404 }
            );
        }
    } catch {
        return NextResponse.json(
            {
                status: "failed",
                error_message: "error while validation user.",
            },
            { status: 500 }
        );
    }

    return NextResponse.json(user);
}
