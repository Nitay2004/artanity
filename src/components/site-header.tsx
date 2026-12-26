import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Collections", href: "#collections" },
  { label: "Our Craft", href: "#craft" },
  { label: "Custom Orders", href: "#custom" },
  { label: "Wholesale", href: "#wholesale" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="bg-primary py-1.5 text-center text-[11px] font-medium tracking-wide text-primary-foreground">
        Handcrafted in small batches · Retail &amp; Wholesale across India
      </div>
      <div className="container-artanity flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-3xl font-semibold tracking-tight text-foreground">
          artanity<span className="text-accent">.</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button asChild size="sm" className="rounded-full">
          <Link href="#contact">
            Get in touch <ArrowRight className="size-3.5" />
          </Link>
        </Button>
      </div>
    </header>
  );
}
