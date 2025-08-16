"use client";

import React from "react";

import { Dock, DockIcon } from "@/components/magicui/dock";
import {
    BugIcon,
    DoorClosedIcon,
    GemIcon,
    HeadsetIcon,
    HouseIcon,
    LayoutListIcon,
    PieChartIcon,
    UserRoundIcon,
} from "lucide-react";
import Link from "next/link";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Logo from "@/../public/Logo.svg";
import UserProfileDropdown from "../user-profile-dropdown";

export type IconProps = React.HTMLAttributes<SVGElement>;

const DashboardDock = () => {
    return (
        <div className="fixed bottom-3 right-1/2 translate-x-1/2">
            <Dock
                direction="middle"
                className="bg-card border border-[#dddddd] dark:border-[#444444] md:hidden"
            >
                <DockIcon>
                    <Link href={"/dashboard/overview"}>
                        <HouseIcon className="w-5 h-5" />
                    </Link>
                </DockIcon>
                <DockIcon>
                    <Link href={"/dashboard/tasks"}>
                        <LayoutListIcon className="w-5 h-5" />
                    </Link>
                </DockIcon>
                <DockIcon>
                    <Link href={"/dashboard/reports"}>
                        <PieChartIcon className="w-5 h-5" />
                    </Link>
                </DockIcon>
                <DockIcon>
                    <UserProfileDropdown />
                </DockIcon>
            </Dock>
        </div>
    );
};

export default DashboardDock;
