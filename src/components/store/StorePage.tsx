"use client";

import * as React from "react";
import { Ecommerce04 } from "./Ecommerce04";
import { HomePage } from "./HomePage";
import { Navbar } from "./Navbar";

type Route = "home" | "shop" | "categories" | "cart";

const routePaths: Record<Route, string> = {
  home: "/",
  shop: "/shop",
  categories: "/categories",
  cart: "/cart",
};

function routeFromPath(pathname: string): Route {
  if (pathname === "/shop" || pathname.startsWith("/shop/")) return "shop";
  if (pathname === "/categories" || pathname.startsWith("/categories/")) return "categories";
  if (pathname === "/cart" || pathname.startsWith("/cart/")) return "cart";
  return "home";
}

function CategoriesPage() {
  const categories = [
    { name: "Smocks", description: "Traditional Ghanaian smocks and Fugu." },
    { name: "Hand-woven fabrics", description: "Authentic fabrics woven by Ghanaian artisans." },
  ];

  return (
    <section className="min-h-[60vh] bg-background py-16 md:py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 md:px-10">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Explore FUGU</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Categories</h1>
          <p className="mt-4 text-muted-foreground">Discover Ghanaian craftsmanship, from traditional smocks to hand-woven fabrics.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {categories.map((category) => (
            <article key={category.name} className="rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold">{category.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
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
    if (route === "categories") return <CategoriesPage />;
    if (route === "cart") return <CartPage />;
    return <HomePage onShopClick={() => navigateTo("shop")} />;
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        cartCount={0}
        activeTo={activeTo}
        onNavigate={(to) => {
          if (to === "home" || to === "store" || to === "categories" || to === "cart") {
            navigateTo(to === "store" ? "shop" : to);
          }
        }}
      />
      <main id="main-content">{renderPage()}</main>
    </div>
  );
}
