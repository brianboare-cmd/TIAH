"use client";

import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  cartCount?: number;
  activeTo?: string;
  onNavigate?: (to: string) => void;
  overlayOnHero?: boolean;
}

const NAV_LINKS = [
  { label: "Home", to: "home" },
  { label: "Shop", to: "store" },
  { label: "Categories", to: "categories" },
] as const;

const isActive = (to: string, activeTo: string | undefined) => to === activeTo;

export function Navbar({
  cartCount = 0,
  activeTo,
  onNavigate,
  overlayOnHero = false,
}: NavbarProps = {}) {
  const handleNavigate = (to: string) => onNavigate?.(to);

  const linkClasses = (active: boolean) =>
    cn(
      "inline-flex h-10 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      active
        ? "bg-accent text-accent-foreground"
        : "text-foreground hover:bg-accent/70",
    );

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "z-40 w-full border-b",
          overlayOnHero
            ? "absolute inset-x-0 top-0 border-white/20 bg-background/15"
            : "sticky top-0 border-border bg-background",
        )}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 w-full max-w-7xl items-center justify-center gap-1 px-3 sm:gap-3 sm:px-6 md:px-10"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.to}
              type="button"
              className={linkClasses(isActive(link.to, activeTo))}
              onClick={() => handleNavigate(link.to)}
              aria-current={isActive(link.to, activeTo) ? "page" : undefined}
            >
              {link.label}
            </button>
          ))}

          <button
            type="button"
            className="relative inline-flex h-10 items-center justify-center gap-2 rounded-md border border-current/25 px-3 text-sm font-medium text-foreground transition-colors hover:bg-accent/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-4"
            aria-label={`Add to cart, ${cartCount} items in cart`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Add to cart</span>
            {cartCount > 0 && (
              <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs text-primary-foreground">
                {cartCount}
              </span>
            )}
          </button>
        </nav>
      </header>
    </>
  );
}
