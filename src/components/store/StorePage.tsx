"use client";

import * as React from "react";
import { Ecommerce04 } from "./Ecommerce04";
import { HomePage } from "./HomePage";
import { Navbar } from "./Navbar";

type View = "home" | "store" | "loading" | "error";

interface StorePageProps {
  initialView?: View;
}

export function StorePage({ initialView = "home" }: StorePageProps) {
  const [view, setView] = React.useState<View>(initialView);

  const navigateTo = (next: View) => setView(next);

  // Both the navbar Shop item and the hero CTA use this exact action.
  const handleShopNavigation = React.useCallback(() => {
    setView("store");
  }, []);

  React.useEffect(() => {
    const openShop = () => handleShopNavigation();
    window.addEventListener("fugu:open-shop", openShop);
    return () => window.removeEventListener("fugu:open-shop", openShop);
  }, [handleShopNavigation]);

  const renderPage = () => {
    if (view === "loading") return <HomePage loading />;
    if (view === "error") return <HomePage error />;
    if (view === "store") return <Ecommerce04 />;
    return <HomePage onShopClick={handleShopNavigation} />;
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        cartCount={0}
        activeTo={view}
        onNavigate={(to) => {
          if (to === "home") navigateTo("home");
          if (to === "store") handleShopNavigation();
        }}
      />

      <main id="main-content">{renderPage()}</main>
    </div>
  );
}
