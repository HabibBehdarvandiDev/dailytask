import { SidebarLink } from "@/types/dashboard/sidebar";
import {
    ChartPieIcon,
    FolderIcon,
    HouseIcon,
    ListTodoIcon,
    SettingsIcon,
    UsersIcon,
} from "lucide-react";

export const sidebarLinks: SidebarLink[] = [
    {
        title: "نمای کلی",
        href: "/dashboard/overview",
        icon: <HouseIcon className="w-5 h-5" />,
    },
    {
        title: "تسک‌ها",
        href: "/dashboard/tasks", // ✅ parent gets href
        icon: <ListTodoIcon className="w-5 h-5" />,
        children: [
            { title: "همه تسک‌ها", href: "/dashboard/tasks" },
            { title: "ایجاد تسک", href: "/dashboard/tasks/create" },
            { title: "دسته‌بندی‌ها", href: "/dashboard/tasks/categories" },
        ],
    },
    {
        title: "پروژه‌ها",
        href: "/dashboard/projects", // ✅ parent gets href
        icon: <FolderIcon className="w-5 h-5" />,
        children: [
            { title: "پروژه‌های من", href: "/dashboard/projects" },
            { title: "ایجاد پروژه", href: "/dashboard/projects/create" },
        ],
    },

    {
        title: "تیم‌ها",
        href: "/dashboard/teams", // ✅ parent gets href
        icon: <UsersIcon className="w-5 h-5" />,
        children: [
            { title: "اعضای تیم", href: "/dashboard/teams" },
            { title: "دعوت به تیم", href: "/dashboard/teams/invite" },
        ],
    },
    {
        title: "تنظیمات",
        href: "/dashboard/profile", // ✅ default parent href (first child usually)
        icon: <SettingsIcon className="w-5 h-5" />,
        children: [
            { title: "پروفایل", href: "/dashboard/profile" },
            { title: "پلن و پرداخت", href: "/dashboard/billing" },
            { title: "اعلان‌ها", href: "/dashboard/notifications" },
            {
                title: "گزارشات",
                href: "/dashboard/reports",
            },
        ],
    },
];
