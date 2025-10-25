import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/auth"; // your helper

export async function GET() {
  const user = await getUserFromToken();
  if (!user) return NextResponse.json({ status: "unauthenticated" }, { status: 401 });

  // sanitize: only return what UI needs
  return NextResponse.json({ status: "ok", user: { userId: user.userId, role: user.role } });
}
