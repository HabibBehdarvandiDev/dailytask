import { HandbagIcon } from "lucide-react";
import { WishListCard } from "./wish-list-card";

const WishListItems = [
    {
        id: 1,
        title: "خرید موس",
        value: 100,
        amount: "4،000،000 / 1،000،000",
        completed: true,
    },
    {
        id: 2,
        title: "گوشی جدید",
        value: 65,
        amount: "6،500،000 / 10،000،000",
        completed: false,
    },
    {
        id: 3,
        title: "سفر کیش",
        value: 40,
        amount: "8،000،000 / 20،000،000",
        completed: false,
    },
    {
        id: 4,
        title: "خرید لپ‌تاپ",
        value: 80,
        amount: "40،000،000 / 50،000،000",
        completed: false,
    },
    {
        id: 5,
        title: "کتابخانه شخصی",
        value: 100,
        amount: "3،000،000 / 3،000،000",
        completed: true,
    },
];

function getProgressColor(value: number) {
    if (value < 35) return "stroke-yellow-400 stroke-6";
    if (value < 75) return "stroke-primary stroke-6";
    return "stroke-green-400 stroke-6";
}

const WishListContainer = () => {
    const sortedItems = [...WishListItems].sort((a, b) => {
        return Number(b.completed) - Number(a.completed);
    });

    return (
        <div className="flex flex-col gap-4">
            {/* Section Header */}
            <h4 className="pr-4 flex items-center text-muted-foreground text-base gap-2">
                <HandbagIcon className="w-5 h-5" />
                لیست آرزو
            </h4>

            {/* Cards */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 grid-rows-1 gap-4">
                {sortedItems.map((item) => (
                    <WishListCard
                        key={item.id}
                        title={item.title}
                        progress={item.value}
                        amount={item.amount}
                        completed={item.completed}
                        size={60}
                        progressClassName={getProgressColor(item.value)}
                    />
                ))}
            </div>
        </div>
    );
};

export default WishListContainer;
