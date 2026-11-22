"use client";

import { ShoppingBag, Menu, X as XIcon } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { ThemeToggle } from "./ThemeToggle";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetOverlay,
  SheetHeader,
} from "@/components/ui/sheet";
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
  { label: "About", to: "about" },
] as const;

const isActive = (to: string, activeTo: string | undefined) => to === activeTo;

const navLinkClasses = (active: boolean) =>
  cn(
    "text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    active
      ? "bg-accent text-accent-foreground"
      : "hover:bg-accent active:bg-accent/80 text-foreground",
  );

export function Navbar({
  cartCount = 0,
  activeTo,
  onNavigate,
  overlayOnHero = false,
}: NavbarProps = {}) {
  const handleNavigate = (to: string) => {
    onNavigate?.(to);
  };

  return (
    <>
      <a
        href="#main-content"
        className={cn(
          "sr-only",
          "focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50",
          "focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground",
          "focus:rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        )}
      >
        Skip to content
      </a>

      <header
        className={cn(
          "z-40 border-b",
          overlayOnHero
            ? "absolute inset-x-0 top-0 border-white/20 bg-background/15 backdrop-blur-sm"
            : "sticky top-0 border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        )}
      >
        <div className="mx-auto flex h-16 w-full items-center px-6 md:px-10 gap-4">
          <div className="flex items-center gap-8 shrink-0">
            <Sheet>
              <SheetTrigger asChild>
                <LiquidButton
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label="Open navigation menu"
                  className="hidden md:flex focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Menu className="h-5 w-5" />
                </LiquidButton>
              </SheetTrigger>
              <SheetOverlay />
              <SheetContent side="right" className="w-80">
                <SheetHeader className="border-b border-border pb-4">
                  <LiquidButton
                    variant="ghost"
                    size="sm"
                    onClick={() => handleNavigate("home")}
                    className="font-semibold tracking-tight justify-between w-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    TIAH
                  </LiquidButton>
                  <SheetClose asChild>
                    <LiquidButton
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="rounded-full p-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      aria-label="Close menu"
                    >
                      <XIcon className="h-4 w-4" />
                    </LiquidButton>
                  </SheetClose>
                </SheetHeader>
                <nav className="flex-1 p-6 space-y-2">
                  {NAV_LINKS.map((link) => (
                    <LiquidButton
                      key={link.to}
                      type="button"
                      variant="ghost"
                      size="sm"
                      className={cn(
                        "text-left font-medium h-9 px-4 rounded-lg",
                        navLinkClasses(isActive(link.to, activeTo)),
                      )}
                      onClick={() => handleNavigate(link.to)}
                      aria-current={isActive(link.to, activeTo) ? "page" : undefined}
                    >
                      {link.label}
                    </LiquidButton>
                  ))}
                </nav>
                <div className="p-6 border-t border-border">
                  <ThemeToggle />
                  <LiquidButton
                    type="button"
                    variant="outline"
                    size="sm"
                    className="w-full mt-4 relative focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    aria-label={`Cart, ${cartCount} items`}
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Cart
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                  </LiquidButton>
                </div>
              </SheetContent>
            </Sheet>

            <LiquidButton
              variant="ghost"
              size="sm"
              onClick={() => handleNavigate("home")}
              className="font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              TIAH
            </LiquidButton>
          </div>

          <div className="hidden md:flex flex-1 items-center justify-center gap-1">
            {NAV_LINKS.map((link) => (
              <LiquidButton
                key={link.to}
                type="button"
                variant="ghost"
                size="sm"
                className={navLinkClasses(isActive(link.to, activeTo))}
                onClick={() => handleNavigate(link.to)}
                aria-current={isActive(link.to, activeTo) ? "page" : undefined}
              >
                {link.label}
              </LiquidButton>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-1 shrink-0">
            <ThemeToggle />
            <LiquidButton
              type="button"
              variant="outline"
              size="sm"
              className="relative focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label={`Cart, ${cartCount} items`}
            >
              <ShoppingBag className="h-4 w-4 mr-2" />
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </LiquidButton>
          </div>
        </div>
      </header>
    </>
  );
}
