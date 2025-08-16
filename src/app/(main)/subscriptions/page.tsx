import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PriceCard from "@/components/shared/main/subscriptions/pricing/price-card";
import { Badge } from "@/components/ui/badge";
import { ShineBorder } from "@/components/magicui/shine-border";

const PricingPlans = [
    {
        title: "رایگان",
        recommended: false,
        shortDescription: "مدیریت پایه تسک‌ها با امکانات محدود",
        annualPrice: 0,
        monthlyPrice: 0,
        href: "/signup?plan=free",
        features: [
            "مدیریت تا 10 تسک",
            "اتوماسیون پایه گردش کار",
            "پشتیبانی از جامعه کاربران",
            "دسترسی روی یک دستگاه",
        ],
    },
    {
        title: "حرفه‌ای",
        recommended: true,
        shortDescription:
            "ابزارهای پیشرفته برای تیم‌های در حال رشد و بهره‌وری بیشتر",
        annualPrice: 2500000,
        monthlyPrice: 250000,
        href: "/signup?plan=pro",
        features: [
            "تسک‌های نامحدود",
            "اولویت‌بندی هوشمند تسک‌ها",
            "اتوماسیون سفارشی گردش کار",
            "همگام‌سازی چند دستگاه",
            "پشتیبانی ایمیل اولویت‌دار",
        ],
    },
    {
        title: "پریمیوم",
        recommended: false,
        shortDescription: "راهکار کامل مدیریت برای سازمان‌ها و تیم‌های بزرگ",
        annualPrice: 6200000,
        monthlyPrice: 620000,
        href: "/signup?plan=premium",
        features: [
            "تمام ویژگی‌های حرفه‌ای",
            "همکاری تیمی و مدیریت نقش‌ها",
            "داشبورد تحلیل‌های پیشرفته",
            "مدیر حساب اختصاصی",
            "پشتیبانی 24/7 تلفنی و چت",
        ],
    },
];

const SubscriptionsPage: React.FC = () => {
    return (
        <section className="container mx-auto p-4 flex flex-col items-center gap-6 min-h-screen mt-10">
            {/* Header */}
            <div className="text-center text-pretty max-w-xl mx-auto flex flex-col gap-4 px-4">
                <h1 className="text-4xl font-bold text-foreground leading-relaxed">
                    یکبار پرداخت کن، برای همیشه استفاده کن
                </h1>
                <p className="text-muted-foreground text-sm leading-relaxed">
                    همین حالا با دیلی تسک شروع کن، تا قدرت مدیریت پروژه و حتی
                    زندگی رو تجربه کنی.
                </p>
            </div>

            {/* Tabs */}
            <div className="w-full max-w-7xl px-4">
                <Tabs defaultValue="annually" className="w-full">
                    <TabsList className="self-center max-w-md mx-auto relative">
                        <ShineBorder
                            shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
                        />

                        <TabsTrigger value="annually" className="p-4">
                            <Badge>- 10%</Badge>
                            سالانه
                        </TabsTrigger>
                        <TabsTrigger value="monthly" className="p-4">
                            ماهانه
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent
                        dir="rtl"
                        value="annually"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
                    >
                        {PricingPlans.map((plan) => (
                            <PriceCard
                                key={plan.title}
                                title={plan.title}
                                shortDescription={plan.shortDescription}
                                recommended={plan.recommended}
                                price={plan.annualPrice}
                                href={plan.href}
                                features={plan.features}
                                isAnnual
                            />
                        ))}
                    </TabsContent>

                    <TabsContent
                        dir="rtl"
                        value="monthly"
                        className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8"
                    >
                        {PricingPlans.map((plan) => (
                            <PriceCard
                                key={plan.title}
                                title={plan.title}
                                shortDescription={plan.shortDescription}
                                recommended={plan.recommended}
                                price={plan.monthlyPrice}
                                href={plan.href}
                                features={plan.features}
                            />
                        ))}
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    );
};

export default SubscriptionsPage;
