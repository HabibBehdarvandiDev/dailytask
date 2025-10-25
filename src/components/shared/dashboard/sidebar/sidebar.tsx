"use client";

import { sidebarLinks } from "@/data/dashboard/sidebar/sidebarLinks";
import { usePathname } from "next/navigation";
import SidebarHeader from "./sidebar-header";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarMenuAction,
    SidebarMenuSub,
    SidebarMenuSubItem,
    SidebarMenuSubButton,
    SidebarFooter,
} from "@/components/ui/sidebar";
import {
    Collapsible,
    CollapsibleTrigger,
    CollapsibleContent,
} from "@/components/ui/collapsible";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import UserProfileDropdown from "../user-profile-dropdown";

const DashboardSidebar = () => {
    const path = usePathname();

    return (
        <Sidebar
            className="hidden md:flex border-l border-[#DDDDDD] dark:border-[#444444]"
            side="right"
            dir="rtl"
        >
            <SidebarHeader />

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>منو</SidebarGroupLabel>
                    <SidebarMenu>
                        {sidebarLinks.map((link) => (
                            <Collapsible
                                key={link.title}
                                asChild
                                defaultOpen={isGroupActive(link, path)}
                            >
                                <SidebarMenuItem>
                                    {/* Parent row */}
                                    <div className="flex items-center justify-between ">
                                        <SidebarMenuButton
                                            asChild
                                            tooltip={link.title}
                                            isActive={isActiveLink(link, path)}
                                            className="flex-1 "
                                        >
                                            <Link href={link.href || "#"}>
                                                {link.icon}
                                                <span>{link.title}</span>
                                            </Link>
                                        </SidebarMenuButton>

                                        {link.children?.length ? (
                                            <CollapsibleTrigger asChild>
                                                <SidebarMenuAction className="ml-auto transition-transform data-[state=open]:-rotate-90">
                                                    <ChevronRight className="w-4 h-4" />
                                                </SidebarMenuAction>
                                            </CollapsibleTrigger>
                                        ) : null}
                                    </div>

                                    {/* Collapsible submenu */}
                                    {link.children?.length ? (
                                        <CollapsibleContent>
                                            <SidebarMenuSub
                                                dir="rtl"
                                                className="border-r border-l-0"
                                            >
                                                {link.children.map((child) => (
                                                    <SidebarMenuSubItem
                                                        key={child.title}
                                                    >
                                                        <SidebarMenuSubButton
                                                            asChild
                                                            isActive={
                                                                path ===
                                                                child.href
                                                            }
                                                            className="py-4"
                                                        >
                                                            <Link
                                                                href={`${child.href}`}
                                                            >
                                                                {child.title}
                                                            </Link>
                                                        </SidebarMenuSubButton>
                                                    </SidebarMenuSubItem>
                                                ))}
                                            </SidebarMenuSub>
                                        </CollapsibleContent>
                                    ) : null}
                                </SidebarMenuItem>
                            </Collapsible>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="md:hidden">
                <UserProfileDropdown />
            </SidebarFooter>
        </Sidebar>
    );
};

export default DashboardSidebar;

// Helpers
function isGroupActive(link: any, path: string): boolean {
    return (
        link.children?.some(
            (child: { href?: string }) =>
                child.href && path.startsWith(child.href)
        ) ?? false
    );
}

function isActiveLink(link: any, path: string): boolean {
    if (link.href && path.startsWith(link.href)) return true;
    return isGroupActive(link, path);
}
