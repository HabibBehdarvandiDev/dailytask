"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { CheckIcon } from "lucide-react";

interface CircularProgressProps {
  value?: number; // 0-100
  renderLabel?: (progress: number) => React.ReactNode;
  size?: number;
  circleStrokeWidth?: number;
  progressStrokeWidth?: number;
  shape?: "butt" | "round" | "square";
  baseClassName?: string; // background ring
  progressClassName?: string; // progress arc
  labelClassName?: string; // text in center
  showLabel?: boolean;

  // New props
  completed?: boolean;
  completedClassName?: string; // background of completed state
  completedIcon?: React.ReactNode; // icon in center
}

export function CircularProgress({
  value,
  renderLabel,
  size = 100,
  circleStrokeWidth = 10,
  progressStrokeWidth = 10,
  shape = "round",
  baseClassName = "stroke-primary/25",
  progressClassName = "stroke-primary",
  labelClassName,
  showLabel = false,

  completed = false,
  completedClassName = "bg-green-500",
  completedIcon = <CheckIcon className="w-6 h-6 text-white" />,
}: CircularProgressProps) {
  const radius = size / 2 - Math.max(circleStrokeWidth, progressStrokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - value / 100);

  if (completed) {
    return (
      <div
        className={cn(
          "inline-flex items-center justify-center rounded-full",
          completedClassName
        )}
        style={{ width: size, height: size }}
      >
        {completedIcon}
      </div>
    );
  }

  return (
    <div className="relative inline-flex" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: "rotate(-90deg)" }}
        className="block"
      >
        {/* Base Circle */}
        <circle
          r={radius}
          cx={size / 2}
          cy={size / 2}
          fill="transparent"
          strokeWidth={circleStrokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={0}
          className={cn(baseClassName)}
        />
        {/* Progress */}
        <circle
          r={radius}
          cx={size / 2}
          cy={size / 2}
          fill="transparent"
          strokeWidth={progressStrokeWidth}
          strokeLinecap={shape}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className={cn("transition-all duration-300", progressClassName)}
        />
      </svg>

      {showLabel && (
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center text-center",
            labelClassName
          )}
        >
          {renderLabel ? renderLabel(value) : `${value}%`}
        </div>
      )}
    </div>
  );
}
