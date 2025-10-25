"use client";
import useSWR from "swr";
import { jsonFetcher } from "@/lib/fetcher";

type SessionResponse =
  | { status: "ok"; user: { userId: string; role: string } }
  | { status: "unauthenticated" };

export function useSession() {
  const { data, error, isLoading, mutate } = useSWR<SessionResponse>(
    "/api/v1/auth/session",
    jsonFetcher,
    {
      // SWR tuning (change as you like)
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      dedupingInterval: 3000,
    }
  );

  return {
    user: data?.status === "ok" ? data.user : null,
    isLoading,
    isError: Boolean(error),
    // call this after login/logout to refresh
    refresh: () => mutate(),
  };
}
