import { ArrowUpRight } from "lucide-react";

const shopLinks = [
  { label: "Home", href: "/" },
  { label: "Shop all", href: "/shop" },
  { label: "Shopping cart", href: "/cart" },
];

export function MinimalFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_85%_at_12%_0%,rgba(198,90,0,0.08),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-6 py-12 sm:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-6">
            <a href="/" aria-label="FUGU home" className="inline-flex items-center">
              <img src="/logo.png" alt="FUGU" className="h-14 w-auto object-contain" />
            </a>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
              Wear Ghana. Wear Heritage. Discover Ghanaian-made smocks and hand-woven fabrics, shaped by tradition and crafted to be worn with pride.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Explore</h2>
            <ul className="mt-4 space-y-3">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="group inline-flex items-center gap-1 text-sm transition-colors hover:text-primary">
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Our promise</h2>
            <p className="mt-4 max-w-xs text-sm leading-7 text-muted-foreground">
              Celebrating Ghanaian craftsmanship, cultural identity and the people who keep our heritage alive.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} FUGU. All rights reserved.</p>
          <p>Made with pride in Ghana.</p>
        </div>
      </div>
    </footer>
  );
}
