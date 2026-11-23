"use client";

import { Grid2X2, Home, ShoppingBag, Store } from "lucide-react";
import { NavBar, type NavItem } from "@/components/ui/tubelight-navbar";

interface NavbarProps {
  cartCount?: number;
  activeTo?: string;
  onNavigate?: (to: string) => void;
  onCartClick?: () => void;
}

export function Navbar({
  cartCount = 0,
  activeTo = "home",
  onNavigate,
  onCartClick,
}: NavbarProps = {}) {
  const items: NavItem[] = [
    { name: "Home", url: "/", icon: Home, onClick: () => onNavigate?.("home") },
    { name: "Shop", url: "/shop", icon: Store, onClick: () => onNavigate?.("store") },
    { name: "Categories", url: "/categories", icon: Grid2X2, onClick: () => onNavigate?.("categories") },
    {
      name: cartCount > 0 ? `Add to cart (${cartCount})` : "Add to cart",
      url: "/cart",
      icon: ShoppingBag,
      onClick: () => (onCartClick ? onCartClick() : onNavigate?.("cart")),
    },
  ];

  return (
    <>
      <a
        href="/#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <NavBar
        items={items}
        activeItem={activeTo === "store" ? "Shop" : activeTo === "categories" ? "Categories" : activeTo === "cart" ? "Add to cart" : "Home"}
      />
    </>
  );
}
