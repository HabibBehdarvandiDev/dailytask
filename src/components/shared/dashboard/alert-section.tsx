import { TriangleAlertIcon } from "lucide-react";
import React from "react";

const alerts = [
  {
    id: 1,
    text: (
      <>
        شما ۴ تسک انجام نشده دارید،{" "}
        <span className="text-destructive font-semibold">۸،۳۰۰،۰۰۰</span>{" "}
        هزارتومان از درآمد شما عقب افتاده.
      </>
    ),
    size: "sm",
  },
  {
    id: 2,
    text: "کمتر از ۱ روز تا زمان پرداخت وام باقی مانده",
    size: "sm",
  },
  {
    id: 3,
    text: "کمتر از ۲ روز تا زمان چرخه خرید غذایی شما باقی مانده",
    size: "sm",
  },
];

const AlertSection = () => {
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

export default AlertSection;
