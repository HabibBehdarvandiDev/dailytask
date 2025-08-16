"use client";
import Logo from "@/../public/Logo.svg";
import { SidebarLink } from "@/types/dashboard/sidebar";
import { ChartPieIcon, HouseIcon, NotepadTextIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const sidebarLinks: SidebarLink[] = [
    {
        title: "نمای کلی",
        href: "/dashboard/overview",
        icon: <HouseIcon className="w-5 h-5" />,
    },
    {
        title: "ایجاد تسک",
        href: "/dashboard/tasks/create",
        icon: <NotepadTextIcon className="w-5 h-5" />,
    },
    {
        title: "گزارشات",
        href: "/dashboard/reports",
        icon: <ChartPieIcon className="w-5 h-5" />,
    },
];

const DashboardSidebar = () => {
    const path = usePathname();
    return (
        <aside className="w-76 bg-card border-l border-[#DDDDDD] dark:border-[#444444] hidden md:flex md:flex-col">
            {/* sidebar header */}
            <div
                className="sidebar-header min-h-20 p-5 border-b border-[#DDDDDD] dark:border-[#444444] flex justify-center items-center"
                dir="ltr"
            >
                <Link href={"/"} className="flex gap-2">
                    <Image src={Logo.src} alt="logo" width={50} height={50} />
                    <div className="">
                        <h1 className="text-2xl font-medium text-foreground font-bagel">
                            DailyTask
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Small Task, Big Wins
                        </p>
                    </div>
                </Link>
            </div>

            {/* navigation */}

            <div className="w-full p-4 flex flex-col space-y-1">
                {sidebarLinks.map((link, idx) => (
                    <Link
                        key={idx}
                        href={link.href}
                        className={`flex items-center justify-start align-middle gap-2 px-3 py-2 rounded-lg   ${
                            path.startsWith(link.href)
                                ? "text-primary-foreground bg-primary"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        }`}
                    >
                        {link.icon && link.icon} {link.title}
                    </Link>
                ))}
            </div>
        </aside>
    );
};

export default DashboardSidebar;
