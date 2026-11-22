"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
  onClick?: () => void;
}

interface NavBarProps {
  items: NavItem[];
  activeItem?: string;
  className?: string;
}

export function NavBar({ items, activeItem, className }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(activeItem ?? items[0]?.name ?? "");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (activeItem) setActiveTab(activeItem);
  }, [activeItem]);

  return (
    <div
      className={cn(
        "fixed bottom-4 left-1/2 z-50 -translate-x-1/2 sm:bottom-auto sm:top-5",
        className,
      )}
    >
      <nav
        aria-label="Main navigation"
        className="flex items-center gap-1 rounded-full border border-border/70 bg-background/95 px-1.5 py-1.5 shadow-lg"
      >
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;
          const isCart = item.name === "Add to cart";

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setActiveTab(item.name);
                item.onClick?.();
              }}
              aria-current={isActive ? "page" : undefined}
              aria-label={item.name}
              className={cn(
                "relative inline-flex h-10 cursor-pointer items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors sm:px-5",
                isActive ? "text-primary" : "text-foreground/80 hover:text-primary",
              )}
            >
              <span className="relative z-10 hidden md:inline">{item.name}</span>
              <span className="relative z-10 md:hidden">
                <Icon size={18} strokeWidth={2.25} />
              </span>
              {isActive && (
                <motion.div
                  layoutId="tiah-navbar-active"
                  className="absolute inset-0 rounded-full bg-primary/10"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  {!isMobile && !isCart && (
                    <div className="absolute -top-1.5 left-1/2 h-1 w-7 -translate-x-1/2 rounded-t-full bg-primary shadow-[0_0_12px_2px] shadow-primary/50" />
                  )}
                </motion.div>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
