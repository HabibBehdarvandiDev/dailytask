import { Button } from "@/components/ui/button";
import { signIn } from "next-auth/react";
import Image from "next/image";
import React from "react";

const OAuthSignInButtons = () => {
    return (
        <div className="flex max-w-lg justify-around gap-4">
            <Button
                type="button"
                onClick={() =>
                    signIn("google", {
                        callbackUrl: "/dashboard/overview",
                    })
                }
                className="relative flex flex-1 items-center justify-center bg-card rounded-full py-7"
                variant={"outline"}
            >
                <Image
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/250px-Google_Favicon_2025.svg.png"
                    alt="google logo"
                    width={25}
                    height={25}
                />
                <span>با گوگل وارد شوید</span>
            </Button>

            <Button
                type="button"
                onClick={() =>
                    signIn("github", {
                        callbackUrl: "/dashboard/overview",
                    })
                }
                className="relative flex flex-1 items-center justify-center bg-card rounded-full py-7"
                variant={"outline"}
            >
                <Image
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Octicons-mark-github.svg/2048px-Octicons-mark-github.svg.png"
                    alt="github logo"
                    width={25}
                    height={25}
                />
                <span>ورود با گیت هاب</span>
            </Button>
        </div>
    );
};

export default OAuthSignInButtons;
