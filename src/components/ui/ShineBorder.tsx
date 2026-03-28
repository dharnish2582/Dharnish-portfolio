"use client";

import React from "react";

interface ShineBorderProps {
  borderRadius?: number;
  duration?: number;
  shineColor?: string;
  className?: string;
}

export function ShineBorder({
  borderRadius = 32,
  duration = 6,
  shineColor = "#ff0000",
  className,
}: ShineBorderProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        borderRadius: `${borderRadius}px`,
        padding: "1px",
       background: `
linear-gradient(120deg,
  transparent,
  hsl(260, 100%, 65%),
  hsl(300, 100%, 65%),
  hsl(20, 100%, 65%),
  transparent
)
`,
backgroundSize: "250% 250%",
animation: `shineMove ${duration}s linear infinite`,
filter: "blur(0.5px)",
opacity: 0.8,
        WebkitMask:
          "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
    />
  );
}