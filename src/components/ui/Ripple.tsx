import React, { type ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/utils";

interface RippleProps extends ComponentPropsWithoutRef<"div"> {
  mainCircleSize?: number;
  mainCircleOpacity?: number;
  numCircles?: number;
}

export const Ripple = React.memo(function Ripple({
  mainCircleSize = 260,
  mainCircleOpacity = 0.35,
  numCircles = 8,
  className,
  ...props
}: RippleProps) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center pointer-events-none z-10",
        className
      )}
      {...props}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 90;
        const opacity = mainCircleOpacity - i * 0.05;

        return (
          <div
            key={i}
            className="absolute animate-ripple rounded-full"
            style={{
  width: `${size}px`,
  height: `${size}px`,
  opacity,
  animationDelay: `${i * 0.2}s`,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",

  // 🔥 GLOW
  background: `radial-gradient(circle,
    rgba(255,0,0,0.4) 0%,
    rgba(255,0,0,0.25) 35%,
    rgba(255,0,0,0.12) 60%,
    transparent 80%)`,

  // 🔥 LAYER SEPARATION (THIS IS NEW)
  border: "1px solid rgba(255,0,0,0.25)",

  // 🔥 SOFT LOOK
  filter: "blur(3px)",
}}
          />
        );
      })}
    </div>
  );
});

Ripple.displayName = "Ripple";