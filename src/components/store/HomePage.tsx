"use client";

import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Globe2,
  HandHeart,
  Leaf,
  Menu,
  MoveRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const ENTER =
  "animate-in fade-in slide-in-from-bottom-4 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] fill-mode-both motion-reduce:animate-none";

interface HomePageProps {
  loading?: boolean;
  error?: boolean;
  onNavigate?: (to: string) => void;
}

const collections = [
  {
    number: "01",
    title: "The Smock Edit",
    subtitle: "A timeless expression of Ghanaian identity.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1100&q=85",
    alt: "Contemporary fashion editorial",
    className: "md:col-span-7",
  },
  {
    number: "02",
    title: "Woven Stories",
    subtitle: "Hand-woven fabrics, rich in detail and meaning.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=85",
    alt: "Textile craftsmanship and woven fabric",
    className: "md:col-span-5",
  },
];

export function HomePage({
  loading = false,
  error = false,
  onNavigate,
}: HomePageProps) {
  if (error) {
    return (
      <section className="bg-[#f5f0e7] py-24 text-[#25251f]">
        <div className="mx-auto max-w-6xl px-6 text-center md:px-10">
          <h2 className="text-3xl font-semibold">We’ll be right back.</h2>
          <p className="mt-4 text-[#716b60]">
            We couldn’t load the homepage. Please refresh and try again.
          </p>
          <Button className="mt-8 bg-[#263d35] text-white hover:bg-[#1b3029]" onClick={() => window.location.reload()}>
            Try again
          </Button>
        </div>
      </section>
    );
  }

  if (loading) return <HomeSkeleton />;

  return (
    <div className="overflow-hidden bg-[#f5f0e7] text-[#25251f]">
      <div className="border-b border-[#d8d0c2] bg-[#263d35] px-4 py-2.5 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-[#f5f0e7] sm:text-[11px]">
        Rooted in Ghana · Woven with heritage · Made to be worn everywhere
      </div>

      <section className="relative isolate min-h-[680px] bg-[#263d35] text-[#f5f0e7] md:min-h-[760px]">
        <div className="absolute inset-0 -z-20">
          <img
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2200&q=90"
            alt="Fashion editorial featuring contemporary African-inspired styling"
            className="h-full w-full object-cover object-center opacity-55"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#172a24]/95 via-[#172a24]/65 to-[#172a24]/10" />
        <div className="mx-auto flex min-h-[680px] max-w-[1440px] flex-col justify-center px-6 pb-20 pt-24 md:min-h-[760px] md:px-12 lg:px-20">
          <div className={cn(ENTER, "max-w-3xl")}>
            <p className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d6b889] sm:text-xs">
              <span className="h-px w-10 bg-[#d6b889]" />
              The beauty of our heritage
            </p>
            <h1 className="max-w-3xl font-serif text-5xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[88px]">
              Woven from
              <br />
              <span className="italic text-[#d6b889]">our roots.</span>
              <br />
              Made for the world.
            </h1>
            <p className="mt-7 max-w-lg text-sm leading-7 text-[#eee8dc]/85 sm:text-base sm:leading-8">
              Discover Ghanaian smocks and hand-woven fabrics shaped by generations
              of skill, culture and creativity.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                onClick={() => onNavigate?.("store")}
                className="h-12 rounded-none bg-[#d6b889] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#263d35] hover:bg-[#e5cba4]"
              >
                Explore the collection <ArrowUpRight className="ml-3 h-4 w-4" />
              </Button>
              <a
                href="#our-story"
                className="group inline-flex h-12 items-center gap-3 px-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#f5f0e7] transition-colors hover:text-[#d6b889]"
              >
                Our story <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-y-1" />
              </a>
            </div>
          </div>
          <div className="absolute bottom-8 left-6 right-6 flex items-end justify-between border-t border-white/25 pt-4 text-[9px] uppercase tracking-[0.2em] text-white/70 md:left-12 md:right-12 lg:left-20 lg:right-20">
            <span>Ghanaian craftsmanship</span>
            <span className="hidden sm:block">Tradition, thoughtfully carried forward</span>
            <span>01 / 03</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28 lg:px-20">
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-end">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8a6846]">
              More than what you wear
            </p>
            <h2 className="max-w-xl font-serif text-4xl leading-[1.12] tracking-[-0.035em] sm:text-5xl md:text-6xl">
              Every thread carries a <span className="italic text-[#8a6846]">story.</span>
            </h2>
          </div>
          <p className="max-w-xl pb-1 text-sm leading-7 text-[#716b60] md:justify-self-end md:text-base md:leading-8">
            TIAH brings the richness of Ghanaian textile traditions closer to
            you. From the character of the smock to the rhythm of hand-woven
            cloth, each piece is a connection to the hands, heritage and
            creativity behind it.
          </p>
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12 md:pb-32 lg:px-20">
        <div className="mb-8 flex items-end justify-between border-b border-[#d8d0c2] pb-5">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8a6846]">Discover TIAH</p>
            <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">Shop our collections</h2>
          </div>
          <button onClick={() => onNavigate?.("store")} className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#263d35] hover:text-[#8a6846] sm:flex">
            View all <MoveRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid gap-5 md:grid-cols-12">
          {collections.map((collection) => (
            <button
              key={collection.number}
              onClick={() => onNavigate?.("store")}
              className={cn("group relative min-h-[420px] overflow-hidden bg-[#ded5c6] text-left md:min-h-[570px]", collection.className)}
            >
              <img
                src={collection.image}
                alt={collection.alt}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171c18]/80 via-[#171c18]/10 to-transparent" />
              <span className="absolute left-6 top-6 text-[10px] font-medium tracking-[0.2em] text-white/85">{collection.number} / COLLECTION</span>
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6 text-white md:p-9">
                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl">{collection.title}</h3>
                  <p className="mt-2 max-w-xs text-xs leading-6 text-white/80 sm:text-sm">{collection.subtitle}</p>
                </div>
                <span className="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 transition-all group-hover:border-[#d6b889] group-hover:bg-[#d6b889] group-hover:text-[#263d35]">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </button>
          ))}
        </div>
        <button onClick={() => onNavigate?.("store")} className="mt-6 flex w-full items-center justify-center gap-2 border border-[#bdb3a4] py-4 text-xs font-semibold uppercase tracking-[0.15em] sm:hidden">
          View all collections <ArrowRight className="h-4 w-4" />
        </button>
      </section>

      <section id="our-story" className="bg-[#e7dfd1]">
        <div className="mx-auto grid max-w-[1440px] md:grid-cols-2">
          <div className="relative min-h-[420px] md:min-h-[650px]">
            <img
              src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1400&q=85"
              alt="Artisan hands at work"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-16 md:px-12 md:py-24 lg:px-20">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8a6846]">Our heritage, your story</p>
            <h2 className="font-serif text-4xl leading-[1.12] tracking-[-0.035em] sm:text-5xl">
              Made with care.
              <br />
              <span className="italic text-[#8a6846]">Rooted in culture.</span>
            </h2>
            <p className="mt-7 max-w-lg text-sm leading-7 text-[#716b60] sm:text-base sm:leading-8">
              Ghana’s textile traditions are living works of art. TIAH celebrates
              the makers, techniques and stories that keep them alive—bringing
              heritage pieces to a new generation in Ghana and around the world.
            </p>
            <a href="#craft-values" className="mt-9 inline-flex w-fit items-center gap-3 border-b border-[#263d35] pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#263d35] hover:border-[#8a6846] hover:text-[#8a6846]">
              What we value <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="craft-values" className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8a6846]">The TIAH perspective</p>
          <h2 className="font-serif text-4xl tracking-[-0.035em] sm:text-5xl">Heritage in every detail.</h2>
        </div>
        <div className="grid gap-10 border-y border-[#d8d0c2] py-10 sm:grid-cols-3 sm:gap-8">
          <div className="text-center">
            <HandHeart className="mx-auto h-7 w-7 text-[#8a6846]" strokeWidth={1.3} />
            <h3 className="mt-5 font-serif text-2xl">Made by hands</h3>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#716b60]">Celebrating the skill, patience and creativity behind Ghanaian craft.</p>
          </div>
          <div className="text-center">
            <Leaf className="mx-auto h-7 w-7 text-[#8a6846]" strokeWidth={1.3} />
            <h3 className="mt-5 font-serif text-2xl">Rooted in culture</h3>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#716b60]">Keeping traditional textile stories visible, valued and relevant.</p>
          </div>
          <div className="text-center">
            <Globe2 className="mx-auto h-7 w-7 text-[#8a6846]" strokeWidth={1.3} />
            <h3 className="mt-5 font-serif text-2xl">Shared worldwide</h3>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#716b60]">Connecting customers in Ghana and across the world with local heritage.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#263d35] px-6 py-20 text-center text-[#f5f0e7] md:py-28">
        <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d6b889]">Carry the story forward</p>
        <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight tracking-[-0.035em] sm:text-5xl md:text-6xl">
          Discover the beauty of Ghana, one thread at a time.
        </h2>
        <Button onClick={() => onNavigate?.("store")} className="mt-9 h-12 rounded-none bg-[#d6b889] px-8 text-xs font-semibold uppercase tracking-[0.16em] text-[#263d35] hover:bg-[#e5cba4]">
          Shop TIAH <ArrowUpRight className="ml-3 h-4 w-4" />
        </Button>
      </section>

      <footer className="bg-[#f5f0e7] px-6 py-10 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 border-t border-[#d8d0c2] pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <a href="#" className="font-serif text-3xl font-semibold tracking-[0.08em]">TIAH</a>
            <p className="mt-2 text-xs text-[#716b60]">Ghanaian heritage, thoughtfully woven.</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#716b60]">
            <button onClick={() => onNavigate?.("home")} className="hover:text-[#263d35]">Home</button>
            <button onClick={() => onNavigate?.("store")} className="hover:text-[#263d35]">Shop</button>
            <a href="#collections" className="hover:text-[#263d35]">Collections</a>
            <a href="#our-story" className="hover:text-[#263d35]">Our story</a>
          </div>
          <p className="text-[10px] text-[#8d8579]">© {new Date().getFullYear()} TIAH. Made with heritage in Ghana.</p>
        </div>
      </footer>
    </div>
  );
}

function HomeSkeleton() {
  return (
    <div className="animate-pulse bg-[#f5f0e7]">
      <div className="h-8 bg-[#d8d0c2]" />
      <div className="min-h-[680px] bg-[#263d35]" />
      <div className="mx-auto max-w-6xl space-y-8 px-6 py-24">
        <div className="h-12 w-2/3 bg-[#ded5c6]" />
        <div className="grid gap-5 md:grid-cols-2">
          <div className="h-[420px] bg-[#ded5c6]" />
          <div className="h-[420px] bg-[#ded5c6]" />
        </div>
      </div>
    </div>
  );
}
