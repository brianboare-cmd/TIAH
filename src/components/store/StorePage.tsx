"use client";

import * as React from "react";
import { Ecommerce04 } from "./Ecommerce04";
import { HomePage } from "./HomePage";
import { Navbar } from "./Navbar";
import { MinimalFooter } from "../ui/minimal-footer";

type Route = "home" | "shop" | "cart";

const routePaths: Record<Route, string> = {
  home: "/",
  shop: "/shop",
  cart: "/cart",
};

function routeFromPath(pathname: string): Route {
  if (pathname === "/shop" || pathname.startsWith("/shop/")) return "shop";
  if (pathname === "/cart" || pathname.startsWith("/cart/")) return "cart";
  return "home";
}


function CartPage() {
  return (
    <section className="min-h-[60vh] bg-background py-16 md:py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 md:px-10">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Your selections</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Shopping cart</h1>
        <p className="text-muted-foreground">Your cart is currently empty.</p>
      </div>
    </section>
  );
}

interface StorePageProps {
  initialView?: "home" | "store" | "loading" | "error";
}

export function StorePage({ initialView = "home" }: StorePageProps) {
  const [route, setRoute] = React.useState<Route>(() => {
    if (typeof window === "undefined") return initialView === "store" ? "shop" : "home";
    return routeFromPath(window.location.pathname);
  });

  const navigateTo = React.useCallback((next: Route) => {
    const nextPath = routePaths[next];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  React.useEffect(() => {
    const handlePopState = () => setRoute(routeFromPath(window.location.pathname));
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const activeTo = route === "shop" ? "store" : route;
  const renderPage = () => {
    if (route === "shop") return <Ecommerce04 />;
    if (route === "cart") return <CartPage />;
    return <HomePage />;
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="/"
        aria-label="FUGU home"
        className="fixed right-4 top-4 z-50 flex h-12 w-12 items-center justify-center sm:right-6 sm:top-5"
        onClick={(event) => {
          event.preventDefault();
          navigateTo("home");
        }}
      >
        <img src="/logo.png" alt="FUGU" className="h-full w-full object-contain" />
      </a>
      <Navbar
        cartCount={0}
        activeTo={activeTo}
        onNavigate={(to) => {
          if (to === "home" || to === "store" || to === "cart") {
            navigateTo(to === "store" ? "shop" : to);
          }
        }}
      />
      <main id="main-content">{renderPage()}</main>
      <MinimalFooter />
    </div>
  );
}
