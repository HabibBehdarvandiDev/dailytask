"use client";

import Logo from "@/../public/Logo.svg";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import moment from "moment-jalaali";
import "moment-timezone";
import Image from "next/image";
import { useEffect, useState } from "react";
import UserProfileDropdown from "../user-profile-dropdown";
import { SidebarTrigger } from "@/components/ui/sidebar";

moment.loadPersian({ dialect: "persian-modern", usePersianDigits: true });
moment.locale("fa");

const DashboardHeader = () => {
    const [now, setNow] = useState(() => moment().tz("Asia/Tehran"));

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(moment().tz("Asia/Tehran"));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatted = `${now.format("dddd jD jMMMM")} - ${now.format("HH:mm")}`;

    return (
        <header className="bg-card min-h-23 p-4 flex justify-between items-center align-middle border-b border-[#DDDDDD] dark:border-[#444444] ">
            <div className="hidden md:block">
                <UserProfileDropdown />
            </div>
            <div className="md:hidden">
                <SidebarTrigger />
            </div>
            <div className="flex space-x-3 items-center justify-around">
               
                <p className="text-sm text-muted-foreground">{formatted}</p>
            </div>

            <AnimatedThemeToggler />
        </header>
    );
};

export default DashboardHeader;
