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

  // The hero CTA is a native #shop link, so navigation also works without
  // relying on a React click callback passing through animated layers.
  React.useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#shop") setView("store");
      if (window.location.hash === "#home") setView("home");
    };
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleShopNavigation = React.useCallback(() => {
    setView("store");
  }, []);

  const renderPage = () => {
    if (view === "loading") return <HomePage loading />;
    if (view === "error") return <HomePage error />;
    if (view === "store") return <Ecommerce04 />;
    return <HomePage />;
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        cartCount={0}
        activeTo={view}
        onNavigate={(to) => {
          if (to === "home") {
            navigateTo("home");
            window.location.hash = "home";
          }
          if (to === "store") handleShopNavigation();
        }}
      />

      <main id="main-content">{renderPage()}</main>
    </div>
  );
}
