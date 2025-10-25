// /providers/UserProvider.tsx
import React, { ReactNode } from "react";
import { getUserFromToken, UserPayload } from "@/lib/auth/jwt";

interface UserProviderProps {
  children: ReactNode;
}

export interface UserContextType {
  user: UserPayload | null;
}

export const UserProvider = async ({ children }: UserProviderProps) => {
  const user = await getUserFromToken();

  return (
    <UserContext.Provider value={{ user }}>
      {children}
    </UserContext.Provider>
  );
};

// Create a context to consume in client components
import { createContext, useContext } from "react";

export const UserContext = createContext<UserContextType>({ user: null });

export const useUser = () => useContext(UserContext);
