// components/user-dropdown-skeleton.tsx
"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const UserDropdownSkeleton = () => {
  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger className="outline-0">
        <div className="p-1 rounded-lg md:py-2 md:px-4 md:rounded-xl border border-dashed border-[#dddddd] dark:border-[#444444] flex gap-3">
          {/* Avatar skeleton */}
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="md:flex flex-col items-start justify-center gap-1">
            {/* Name skeleton */}
            <Skeleton className="h-4 w-28 rounded-md" />
            {/* Subscription skeleton */}
            <Skeleton className="h-3 w-20 rounded-md" />
          </div>
        </div>
      </DropdownMenuTrigger>
    </DropdownMenu>
  );
};

export default UserDropdownSkeleton;
