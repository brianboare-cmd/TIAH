"use client";

import { ArrowRight, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Hero10 } from "@/components/ui/hero-10";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

const ENTER =
  "animate-in fade-in slide-in-from-bottom-4 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] fill-mode-both motion-reduce:animate-none";

interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  image: string;
}

const MEDIA = "https://hirael.com/media/blocks/ecommerce-04";

const FEATURED: readonly Product[] = [
  {
    id: "atlas-headphones",
    name: "Atlas Over-Ear Headphones",
    price: 249,
    rating: 4.8,
    reviews: 1204,
    inStock: true,
    image: `${MEDIA}/atlas-headphones.jpg`,
  },
  {
    id: "meridian-watch",
    name: "Meridian Chrono Watch",
    price: 389,
    rating: 4.9,
    reviews: 318,
    inStock: true,
    image: `${MEDIA}/meridian-watch.jpg`,
  },
  {
    id: "volt-runners",
    name: "Volt Runner Sneakers",
    price: 129,
    rating: 4.6,
    reviews: 942,
    inStock: true,
    image: `${MEDIA}/volt-runners.jpg`,
  },
  {
    id: "hydra-bottle",
    name: "Hydra Steel Bottle, 750 ml",
    price: 32,
    rating: 4.4,
    reviews: 1870,
    inStock: true,
    image: `${MEDIA}/hydra-bottle.jpg`,
  },
];

interface HomePageProps {
  loading?: boolean;
  error?: boolean;
}

export function HomePage({ loading = false, error = false }: HomePageProps) {
  if (error) {
    return (
      <section className="bg-background py-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10 text-center">
          <h2 className={cn(ENTER, "text-3xl font-semibold tracking-tight sm:text-4xl")}>
            Something went wrong
          </h2>
          <p className={cn(ENTER, "mt-4 text-base text-muted-foreground")}>
            We couldn't load the homepage right now. Please try again.
          </p>
          <div className={cn(ENTER, "mt-10")}>
            <Button type="button" variant="outline" onClick={() => window.location.reload()}>
              Try again
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-background">
      {loading ? (
        <HomeSkeleton />
      ) : (
        <>
          <Hero10
            title={
              <>
                <span className="text-[#173B78]">Wear</span>{" "}
                <span className="text-[#C65A00]">Ghana,</span>{" "}
                <span className="text-[#16713B]">Wear</span>{" "}
                <span className="text-[#252525]">Heritage.</span>
              </>
            }
            description=""
images={["/Hero1.png", "/Hero2.png", "/Hero3.png"]}
            imageAlts={["Hero image 1", "Hero image 2", "Hero image 3"]}
            animation="subtle"
            variant="standard"
            backgroundImage="/herobackground.png"
            customCTA={
              <InteractiveHoverButton
                text="Shop now"
                type="button"
                onClick={() =>
                  document
                    .querySelector('[data-slot="home-featured"]')
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                aria-label="Shop now"
              />
            }
          />
          <FeaturedProducts />
          <Categories />
        </>
      )}
    </section>
  );
}

function FeaturedProducts() {
  return (
    <div
      data-slot="home-featured"
      className={cn(ENTER, "py-24 border-y border-border")}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex items-center justify-between mb-10 md:mb-14">
          <h2 className="text-xl font-semibold tracking-tight">Featured</h2>
          <Button type="button" variant="outline" size="sm" className="hidden sm:flex">
            View all <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
          {FEATURED.map((product) => (
            <article
              key={product.id}
              data-slot="product-card"
              className="flex flex-col gap-3"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-border bg-muted group">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
                {!product.inStock && (
                  <Badge variant="outline" className="absolute start-2.5 top-2.5 bg-background/85 backdrop-blur">
                    Sold out
                  </Badge>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-medium text-pretty">
                    <a
                      href="#"
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {product.name}
                    </a>
                  </h3>
                  <span className="shrink-0 text-sm font-semibold tabular-nums">
                    ${product.price}
                  </span>
                </div>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Star className="h-3 w-3 fill-[#f59e0b]" />
                  <span className="tabular-nums">{product.rating.toFixed(1)}</span>
                  <span className="tabular-nums">({product.reviews.toLocaleString("en-US")})</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

function Categories() {
  const categories = [
    { name: "Tech", count: 12 },
    { name: "Bags", count: 8 },
    { name: "Apparel", count: 15 },
    { name: "Outdoor", count: 9 },
  ];

  return (
    <div className={cn(ENTER, "py-24")}>
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 className="text-xl font-semibold tracking-tight mb-10 md:mb-14">
          Shop by category
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Button
              key={category.name}
              type="button"
              variant="outline"
              size="sm"
              className="flex items-center justify-between py-4 text-left font-normal"
            >
              {category.name}
              <span className="text-muted-foreground">{category.count}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

function HomeSkeleton() {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-8">
          <div className="h-4 bg-muted rounded w-1/3 animate-pulse" />
          <div className="h-32 bg-muted rounded animate-pulse" />
          <div className="h-4 bg-muted rounded w-1/2 animate-pulse" />
          <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <article key={i} className="flex flex-col gap-3 animate-pulse">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-border bg-muted" />
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-4 bg-muted rounded w-1/2" />
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <div className="h-3 bg-muted rounded-full w-1/3" />
                  <div className="h-3 bg-muted rounded-full w-1/4" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
