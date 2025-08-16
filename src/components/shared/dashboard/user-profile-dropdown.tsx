import Logo from "@/../public/Logo.svg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BugIcon, HeadsetIcon, LogOut, Rocket, User } from "lucide-react";
import Link from "next/link";

const UserProfileDropdown = () => {
    return (
        <DropdownMenu dir="rtl">
            <DropdownMenuTrigger className="outline-0">
                <div className=" p-1 rounded-full md:py-2 md:px-4 md:rounded-xl border border-dashed border-[#dddddd] dark:border-[#444444] flex gap-3">
                    <Avatar>
                        <AvatarImage src={Logo.src} alt="user-profile" />
                        <AvatarFallback className="bg-zinc-300">
                            UN
                        </AvatarFallback>
                    </Avatar>
                    <div className="md:flex flex-col items-start justify-center hidden">
                        <h4 className="text-base text-foreground font-semibold">
                            احمدرضا شاهی
                        </h4>
                        <p className="text-sm text-muted-foreground">
                            اشتراک رایگان
                        </p>
                    </div>
                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                className="mt-2 w-62 border border-[#dddddd] dark:border-[#444444]"
                side="bottom"
            >
                <DropdownMenuItem className="py-3">
                    <div className=" p-1 rounded-full flex gap-3">
                        <Avatar>
                            <AvatarImage src={Logo.src} alt="user-profile" />
                            <AvatarFallback className="bg-zinc-300">
                                UN
                            </AvatarFallback>
                        </Avatar>
                        <div className="md:flex flex-col items-start justify-center ">
                            <h4 className="text-base text-foreground font-semibold">
                                احمدرضا شاهی
                            </h4>
                            <p className="text-sm text-muted-foreground">
                                اشتراک رایگان
                            </p>
                        </div>
                    </div>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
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
                <DropdownMenuItem>
                    <User className="mr-1" /> دعوت اعضا
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <HeadsetIcon className="w-4 h-4" />
                    پشتیبانی
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <BugIcon className="w-4 h-4" />
                    گزارش باگ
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
