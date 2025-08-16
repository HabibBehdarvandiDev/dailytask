import { Highlighter } from "@/components/magicui/highlighter";
import { ShineBorder } from "@/components/magicui/shine-border";
import { ShinyButton } from "@/components/magicui/shiny-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

interface PriceCardProps {
    title: string;
    recommended?: boolean;
    shortDescription: string;
    price: number;
    href: string;
    isAnnual?: boolean;
    features: string[];
}

const PriceCard: React.FC<PriceCardProps> = ({
    title,
    recommended = false,
    shortDescription,
    price,
    href,
    isAnnual = false,
    features,
}) => {
    return (
        <Card
            className="flex flex-col relative "
            dir="rtl"
            role="region"
            aria-label={`${title} pricing plan`}
        >
            {recommended && (
                <ShineBorder shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]} />
            )}
            <CardContent className="flex flex-col justify-between p-6 min-w-[280px] max-w-md mx-auto">
                {/* Header */}
                <div className="flex flex-col gap-3">
                    <h3 className={`text-3xl font-bold text-foreground`}>
                        {title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        {shortDescription}
                    </p>
                    <h2 className="text-5xl font-bold text-foreground">
                        {price.toLocaleString()}{" "}
                        <span className="text-base text-muted-foreground">
                            تومان / {isAnnual ? "سالانه" : "ماهانه"}
                        </span>
                    </h2>
                </div>

                {/* Call to action */}
                <div className="mt-6">
                    {recommended ? (
                        <ShinyButton
                            className="w-full"
                            aria-label={`خرید طرح ${title}`}
                        >
                            <Link
                                href={href}
                                className="flex items-center justify-center gap-2"
                            >
                                شروع کنید
                                <ArrowRightIcon className="w-4 h-4" />
                            </Link>
                        </ShinyButton>
                    ) : (
                        <Button variant="outline" className="w-full" asChild>
                            <Link
                                href={href}
                                className="inline-flex w-full items-center justify-center gap-2"
                                aria-label={`خرید طرح ${title}`}
                            >
                                شروع کنید
                                <ArrowRightIcon className="w-4 h-4" />
                            </Link>
                        </Button>
                    )}
                </div>

                {/* Features */}
                <ul className="flex flex-col gap-4 mt-6 list-none p-0">
                    {features.map((feature, i) => (
                        <li
                            key={i}
                            className="flex items-center gap-3 text-sm text-muted-foreground"
                            aria-label={`ویژگی: ${feature}`}
                        >
                            <span className="flex items-center justify-center rounded-full w-5 h-5 bg-primary shrink-0">
                                <CheckIcon
                                    className="w-3 h-3 text-white"
                                    strokeWidth={4}
                                />
                            </span>
                            {feature}
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
};

export default PriceCard;
