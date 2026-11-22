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
}

const NAV_LINKS = [
  { label: "Home", to: "home" },
  { label: "Shop", to: "store" },
  { label: "Collections", to: "collections" },
  { label: "Our story", to: "our-story" },
] as const;

const isActive = (to: string, activeTo: string | undefined) => to === activeTo;

const navLinkClasses = (active: boolean) =>
  cn(
    "text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    active ? "text-[#8a6846]" : "text-foreground/80 hover:text-[#8a6846]",
  );

export function Navbar({ cartCount = 0, activeTo, onNavigate }: NavbarProps = {}) {
  const handleNavigate = (to: string) => onNavigate?.(to);

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-[#ded5c6] bg-[#f5f0e7]/95 text-[#25251f] backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-20">
          <div className="flex items-center gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <LiquidButton type="button" variant="ghost" size="sm" aria-label="Open navigation menu" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </LiquidButton>
              </SheetTrigger>
              <SheetOverlay />
              <SheetContent side="right" className="w-80 bg-[#f5f0e7] text-[#25251f]">
                <SheetHeader className="border-b border-[#ded5c6] pb-4">
                  <span className="font-serif text-2xl font-semibold tracking-[0.12em]">TIAH</span>
                  <SheetClose asChild>
                    <LiquidButton type="button" variant="ghost" size="sm" className="rounded-full p-2" aria-label="Close menu">
                      <XIcon className="h-4 w-4" />
                    </LiquidButton>
                  </SheetClose>
                </SheetHeader>
                <nav className="flex-1 space-y-2 p-6">
                  {NAV_LINKS.map((link) => (
                    <LiquidButton key={link.to} type="button" variant="ghost" size="sm" className="h-10 w-full justify-start rounded-lg px-4 text-left" onClick={() => handleNavigate(link.to)} aria-current={isActive(link.to, activeTo) ? "page" : undefined}>
                      {link.label}
                    </LiquidButton>
                  ))}
                </nav>
                <div className="border-t border-[#ded5c6] p-6">
                  <ThemeToggle />
                  <LiquidButton type="button" variant="outline" size="sm" className="relative mt-4 w-full" aria-label={`Cart, ${cartCount} items`}>
                    <ShoppingBag className="mr-2 h-4 w-4" /> Cart
                    {cartCount > 0 && <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#263d35] text-xs text-white">{cartCount}</span>}
                  </LiquidButton>
                </div>
              </SheetContent>
            </Sheet>
            <button type="button" onClick={() => handleNavigate("home")} className="text-left">
              <span className="block font-serif text-[27px] font-semibold leading-none tracking-[0.12em]">TIAH</span>
              <span className="mt-1 hidden text-[8px] uppercase tracking-[0.24em] text-[#8a6846] sm:block">Ghanaian heritage</span>
            </button>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <button key={link.to} type="button" className={navLinkClasses(isActive(link.to, activeTo))} onClick={() => handleNavigate(link.to)} aria-current={isActive(link.to, activeTo) ? "page" : undefined}>
                {link.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LiquidButton type="button" variant="outline" size="sm" className="relative rounded-none border-[#bdb3a4] bg-transparent text-[10px] font-semibold uppercase tracking-[0.12em]" aria-label={`Cart, ${cartCount} items`}>
              <ShoppingBag className="mr-2 h-4 w-4" /> <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#263d35] text-xs text-white">{cartCount}</span>}
            </LiquidButton>
          </div>
        </div>
      </header>
    </>
  );
}
