import { TriangleAlertIcon } from "lucide-react";
import React from "react";

const alerts = [
    {
        id: 2,
        text: "هشدار : فقط برای 3 روز آینده، تسک برای انجام دادن دارید.",
        size: "sm",
    },
];

const AlertSection2 = () => {
    return (
        <section className="bg-card rounded-xl relative overflow-hidden border border-border/50 shadow-sm">
            {/* Accent line */}
            <div className="absolute bg-destructive w-1 h-full right-0 top-0" />

            <div className="flex flex-col gap-3 p-4">
                {alerts.map(({ id, text, size }) => (
                    <p
                        key={id}
                        className={`flex items-start gap-2 text-foreground text-${size} leading-relaxed`}
                    >
                        <TriangleAlertIcon className="text-destructive w-5 h-5 flex-shrink-0 mt-0.5" />
                        <span className="flex-1">{text}</span>
                    </p>
                ))}
            </div>
        </section>
    );
};

export default AlertSection2;
