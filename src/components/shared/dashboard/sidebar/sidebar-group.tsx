"use client";
import { useState } from "react";
import Link from "next/link";
import { SidebarLink } from "@/types/dashboard/sidebar";
import { ChevronLeftIcon } from "lucide-react";

interface SidebarGroupProps {
    link: SidebarLink;
    path: string;
}

export default function SidebarGroup({ link, path }: SidebarGroupProps) {
    const [open, setOpen] = useState(
        link.children?.some(
            (child) => child.href && path.startsWith(child.href)
        ) ?? false
    );

    const isActive = link.children?.some(
        (child) => child.href && path.startsWith(child.href)
    );

    return (
        <div>
            <button
                onClick={() => setOpen(!open)}
                className={`flex items-center justify-between w-full px-3 py-2 rounded-lg gap-2 font-medium ${
                    isActive
                        ? "text-primary-foreground bg-primary"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
            >
                <div className="flex items-center gap-2">
                    {link.icon} {link.title}
                </div>
                <span
                    className={`transition-transform duration-200 ${
                        open ? "-rotate-90" : ""
                    }`}
                >
                    <ChevronLeftIcon className="w-4 h-4" />
                </span>
            </button>

            {open && (
                <ul className="pr-5 mt-1 space-y-1">
                    {link.children!.map((child) => {
                        const childActive =
                            child.href && path.startsWith(child.href);
                        return (
                            <li key={child.title}>
                                <Link
                                    href={child.href!}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                                        childActive
                                            ? "text-primary-foreground bg-primary"
                                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                    }`}
                                >
                                    {child.icon} {child.title}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
