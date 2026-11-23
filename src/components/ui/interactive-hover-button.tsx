"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface InteractiveHoverButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  text?: string;
}

const InteractiveHoverButton = React.forwardRef<
  HTMLAnchorElement,
  InteractiveHoverButtonProps
>(({ text = "Button", className, href = "/shop", ...props }, ref) => {
  return (
    <a
      ref={ref}
      href={href}
      className={cn(
        "pointer-events-auto group relative inline-flex w-40 cursor-pointer items-center justify-center overflow-hidden rounded-full border bg-background p-2.5 text-center font-semibold no-underline",
        className,
      )}
      {...props}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-full"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: [0.15, 0.45, 0.15], scale: [1, 1.035, 1] }}
        transition={{ duration: 2.8, ease: "easeInOut", repeat: Infinity }}
        style={{ border: "1px solid hsl(var(--primary) / 0.45)" }}
      />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/70 to-transparent"
        animate={{ x: ["0%", "520%"] }}
        transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.2 }}
      />
      <span className="relative z-20 inline-block translate-x-1 transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
        {text}
      </span>
      <span className="pointer-events-none absolute top-0 z-20 flex h-full w-full translate-x-12 items-center justify-center gap-2 text-primary-foreground opacity-0 transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100">
        <span>{text}</span>
        <ArrowRight aria-hidden="true" />
      </span>
      <span className="pointer-events-none absolute left-[20%] top-[40%] z-0 h-2 w-2 scale-[1] rounded-lg bg-primary transition-all duration-300 group-hover:left-0 group-hover:top-0 group-hover:h-full group-hover:w-full group-hover:scale-[1.8]" />
    </a>
  );
});

InteractiveHoverButton.displayName = "InteractiveHoverButton";

export { InteractiveHoverButton };
