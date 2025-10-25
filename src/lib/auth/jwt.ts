/* eslint-disable @typescript-eslint/no-explicit-any */
// /lib/auth/jwt.ts
import { jwtVerify } from "jose";
import { cookies } from "next/headers";

export interface UserPayload {
  userId: string;
  email: string;
  name: string;
  plan?: string;
  [key: string]: any; // for additional custom fields
}

export async function getUserFromToken(): Promise<UserPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.JWT_SECRET)
    );
    return payload as UserPayload;
  } catch (err) {
    console.warn("Invalid token:", err);
    return null;
  }
}
