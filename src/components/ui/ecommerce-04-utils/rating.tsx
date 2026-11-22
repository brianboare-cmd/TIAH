"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingProps {
  value: number;
  readOnly?: boolean;
  size?: "sm" | "md" | "lg";
  ariaLabel?: string;
  className?: string;
}

const sizeClasses: Record<string, string> = {
  sm: "h-3 w-3",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

export function Rating({
  value,
  readOnly = false,
  size = "sm",
  ariaLabel,
  className,
}: RatingProps) {
  const stars = [];
  const fullStars = Math.floor(value);
  const hasHalfStar = value % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  for (let i = 0; i < fullStars; i++) {
    stars.push(<Star key={`full-${i}`} className="fill-current" />);
  }
  if (hasHalfStar) {
    stars.push(
      <Star
        key="half"
        className="fill-current"
        style={{ clipPath: "polygon(0 0, 50% 0, 50% 100%, 0 100%)" }}
      />,
    );
  }
  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <Star key={`empty-${i}`} className="fill-muted-foreground/40" />,
    );
  }

  return (
    <div
      className={cn(
        "flex items-center gap-1",
        sizeClasses[size],
        className,
      )}
      aria-label={ariaLabel}
      role={readOnly ? "img" : undefined}
    >
      {stars}
    </div>
  );
}
