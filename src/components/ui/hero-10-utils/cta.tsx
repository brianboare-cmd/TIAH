"use client";

import { Button } from "@/components/ui/button";

export interface CtaProps {
  cta: {
    ctaEnabled: boolean;
    text: string;
    link: string;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
    size?: "default" | "sm" | "lg" | "xs";
  };
}

export function Cta({ cta }: CtaProps) {
  if (!cta?.ctaEnabled) return null;

  return (
    <Button
      asChild
      variant={cta.variant ?? "default"}
      size={cta.size ?? "default"}
    >
      <a
        href={cta.link || "#"}
        className="after:absolute after:inset-0 focus-visible:outline-none"
      >
        {cta.text}
      </a>
    </Button>
  );
}
