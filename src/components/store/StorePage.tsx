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

  const navigateTo = (next: string) => {
    if (next === "home") {
      setView("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (next === "store" || next === "collections") {
      setView("store");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (next === "our-story") {
      if (view !== "home") setView("home");
      window.setTimeout(() => {
        document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  const renderPage = () => {
    if (view === "loading") return <HomePage loading />;
    if (view === "error") return <HomePage error />;
    if (view === "store") return <Ecommerce04 />;
    return <HomePage onNavigate={navigateTo} />;
  };

  return (
    <div className="min-h-screen bg-[#f5f0e7] text-[#25251f]">
      <Navbar cartCount={0} activeTo={view} onNavigate={navigateTo} />
      <main id="main-content">{renderPage()}</main>
    </div>
  );
}
