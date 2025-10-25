import Image from "next/image";
import Link from "next/link";
import React from "react";
import Logo from "@/../public/Logo.svg";


const SidebarHeader = () => {
    return (
        <div
            className="sidebar-header min-h-20 p-5 border-b border-[#DDDDDD] dark:border-[#444444] flex justify-center items-center"
            dir="ltr"
        >
            <Link href={"/"} className="flex gap-2 items-center">
                <Image src={Logo.src} alt="logo" width={50} height={50} />
                <div>
                    <h1 className="text-2xl font-medium text-foreground font-bagel">
                        DailyTask
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Small Task, Big Wins
                    </p>
                </div>
            </Link>
        </div>
    );
};

export default SidebarHeader;
