"use client";

import { PieChart, Pie, Cell } from "recharts";

export default function HalfCircleGauge({
  value = 0,
  size = 200,
  innerRadius = 60,
  outerRadius = 80,
  progressColor = "var(--color-progress)",
  bgColor = "var(--color-bg)",
  showLabel = true,
}) {
  const data = [
    { name: "progress", value: value },
    { name: "remaining", value: 100 - value },
  ];

  return (
    <div className="flex flex-col items-center">
      <PieChart width={size} height={size / 2}>
        <Pie
          data={data}
          cx="50%"
          cy="100%" // bottom center
          startAngle={180}
          endAngle={0}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          paddingAngle={0}
          dataKey="value"
          stroke="none"
          isAnimationActive={true}
          animationDuration={800}
        >
          <Cell key="progress" fill={progressColor} />
          <Cell key="remaining" fill={bgColor} />
        </Pie>
      </PieChart>

      {showLabel && (
        <span
          className="text-lg font-bold mt-2"
          style={{ color: progressColor }}
        >
          {Math.round(value)}%
        </span>
      )}
    </div>
  );
}
