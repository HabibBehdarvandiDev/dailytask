"use client";

import Logo from "@/../public/Logo.svg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSession } from "@/hooks/useSession";
import {
    BugIcon,
    HeadsetIcon,
    LogOut,
    Rocket,
    SettingsIcon,
    User,
    UserPlus2Icon,
} from "lucide-react";
import Link from "next/link";
import UserDropdownSkeleton from "./skeletons/user-dropdown-skeleton";
import axios from "axios";
import { useEffect, useState } from "react";

// ✅ Define types (helps a LOT for clean code)
type SubscriptionPlan = {
    name: string;
};

type UserSubscription = {
    status: string;
    subscriptionplan: SubscriptionPlan;
};

type AppUser = {
    id: string;
    email: string;
    username: string | null;
    is_verified: boolean;
    status: string;
    usersubscription: UserSubscription[];
};

const UserProfileDropdown = () => {
    const { user, isLoading } = useSession();
    const [fetchedUser, setFetchedUser] = useState<AppUser | null>(null);

    // ✅ Fetch user details
    useEffect(() => {
        if (!user?.userId) return;

        const fetchUser = async () => {
            try {
                const res = await axios.get(`/api/v1/users/${user.userId}`);
                setFetchedUser(res.data);
            } catch (err) {
                console.error("Failed to fetch user:", err);
            }
        };

        fetchUser();
    }, [user?.userId]);

    // ✅ Loading state
    if (isLoading || !fetchedUser) {
        return <UserDropdownSkeleton />;
    }

    // ✅ Extract useful info
    const displayName = fetchedUser.username || fetchedUser.email.split("@")[0]; // fallback
    const planName =
        fetchedUser.usersubscription?.[0]?.subscriptionplan?.name || "free";

    const plan =
        planName === "free"
            ? "رایگان"
            : planName === "pro"
            ? "حرفه ای"
            : planName === "bussines"
            ? "شرکتی"
            : "نامشخص"; // fallback if unknown

    return (
        <DropdownMenu dir="rtl">
            <DropdownMenuTrigger className="outline-0">
                <div className="p-1 rounded-lg md:py-2 md:px-4 md:rounded-xl border border-dashed border-[#dddddd] dark:border-[#444444] flex gap-3">
                    <Avatar>
                        <AvatarImage src={Logo.src} alt="user-profile" />
                        <AvatarFallback className="bg-zinc-300">
                            {displayName[0]?.toUpperCase() || "U"}
                        </AvatarFallback>
                    </Avatar>
                    <div className="md:flex flex-col items-start justify-center">
                        <h4 className="text-base text-foreground font-semibold">
                            {displayName}
                        </h4>
                        <p className="text-sm text-muted-foreground">{plan}</p>
                    </div>
                </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent
                className="mt-2 w-62 border border-[#dddddd] dark:border-[#444444]"
                side="bottom"
            >
                {/* Profile preview */}
                <DropdownMenuItem className="py-3" asChild>
                    <Link
                        href={`/dashboard/profile/${user?.userId}`}
                        className="p-1 rounded-full flex gap-3"
                    >
                        <Avatar>
                            <AvatarImage src={Logo.src} alt="user-profile" />
                            <AvatarFallback className="bg-zinc-300">
                                {displayName[0]?.toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <div className="md:flex flex-col items-start justify-center">
                            <h4 className="text-base text-foreground font-semibold">
                                {displayName}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                {plan}
                            </p>
                        </div>
                    </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                {/* Upgrade option */}
                <DropdownMenuItem asChild>
                    <Link
                        href={"/subscriptions"}
                        className="flex-col items-start"
                    >
                        <div className="flex items-center gap-1">
                            <Rocket className="mr-1 h-[18px] w-[18px]" />
                            <span className="font-medium leading-none">
                                خرید اشتراک
                            </span>
                        </div>
                        <p className="text-muted-foreground">
                            اشتراک خود را ارتقا دهید.
                        </p>
                    </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem disabled>
                    <UserPlus2Icon className="mr-1" /> دعوت اعضا
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                    <Link
                        href={`/dashboard/profile/${user?.userId}`}
                        className="flex items-center"
                    >
                        <User className="mr-1" /> پروفایل
                    </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                    <Link
                        href={`/dashboard/setting`}
                        className="flex items-center"
                    >
                        <SettingsIcon className="mr-1" /> تنظیمات
                    </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem asChild>
                    <Link href={`/support`} className="flex items-center">
                        <HeadsetIcon className="mr-1" /> پشتیبانی
                    </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                    <Link href={`/bug-report`} className="flex items-center">
                        <BugIcon className="mr-1" /> گزارش باگ
                    </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem variant="destructive">
                    <LogOut className="mr-1" /> خروج
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default UserProfileDropdown;
