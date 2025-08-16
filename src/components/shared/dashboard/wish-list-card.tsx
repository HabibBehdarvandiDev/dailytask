import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CircularProgress } from "@/components/ui/circular-progress";
import { cn } from "@/lib/utils";

interface WishListCardProps {
    title: string;
    amount: string; // e.g. "4,000,000 / 1,000,000"
    progress?: number; // 0-100
    completed?: boolean;
    size?: number;

    // Custom classes for theming
    baseClassName?: string;
    progressClassName?: string;
    labelClassName?: string;
    completedClassName?: string;

    className?: string; // Card wrapper
}

export function WishListCard({
    title,
    amount,
    progress = 0,
    completed = false,
    size = 40,
    baseClassName = "stroke-accent stroke-4",
    progressClassName = "stroke-primary stroke-4",
    labelClassName = "text-muted-foreground",
    completedClassName = "bg-primary",
    className,
}: WishListCardProps) {
    return (
        <Card
            className={cn(
                "border border-[#dddddd] dark:border-[#444444] rounded-full",
                className
            )}
        >
            <CardContent className="flex gap-3 items-center">
                <CircularProgress
                    value={completed ? 100 : progress}
                    size={size}
                    showLabel
                    baseClassName={baseClassName}
                    progressClassName={progressClassName}
                    labelClassName={labelClassName}
                    completedClassName={completedClassName}
                    completed={completed}
                />
                <div className="flex flex-col items-start justify-center gap-1.5">
                    <h4 className="font-semibold text-foreground">{title}</h4>
                    <p className="text-sm text-muted-foreground">{amount}</p>
                </div>
            </CardContent>
        </Card>
    );
}
