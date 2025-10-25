"use client";
import { SWRConfig } from "swr";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { SessionProvider } from "next-auth/react";

const Providers = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <SessionProvider>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="light"
                    enableSystem
                    disableTransitionOnChange
                >
                    <SWRConfig
                        value={{
                            fetcher: (url: string) =>
                                fetch(url, { credentials: "include" }).then(
                                    (r) => r.json()
                                ),
                        }}
                    >
                        {children}
                    </SWRConfig>
                    <Toaster />
                </ThemeProvider>
            </SessionProvider>
        </>
    );
};

export default Providers;
