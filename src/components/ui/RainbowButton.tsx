import React from "react";

// ✅ simple cn
function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ");
}

interface RainbowButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
}

export const RainbowButton = React.forwardRef<
  HTMLButtonElement,
  RainbowButtonProps
>(({ className, variant = "default", size = "default", ...props }, ref) => {
  
  const base =
  "relative group inline-flex items-center justify-center gap-2 cursor-pointer transition-all text-sm font-medium whitespace-nowrap overflow-hidden rounded-full";

  const sizes = {
    default: "h-10 px-5 py-2",
    sm: "h-8 px-3 text-xs",
    lg: "h-12 px-8 text-base",
  };

  const variants = {
    default:
      "text-white border border-transparent bg-[linear-gradient(#0a0a0a,#0a0a0a),linear-gradient(90deg,#ff0000,#800000,#ff1a1a,#4a0000,#ff0000)] bg-[length:200%] [background-clip:padding-box,border-box] [background-origin:border-box] animate-rainbow",
    outline:
      "text-white border border-white/20 bg-black hover:border-accent",
  };

  return (
    <button
      ref={ref}
      className={cn(base, sizes[size], variants[variant], className)}
      {...props}
    >
      {/* Glow blur */}
      <span className="linear-gradient(90deg,hsl(var(--color-1)),hsl(var(--color-5)),hsl(var(--color-3)),hsl(var(--color-4)),hsl(var(--color-2)))" />

      {/* Text */}
      <span className="relative z-10">{props.children}</span>
    </button>
  );
});

RainbowButton.displayName = "RainbowButton";