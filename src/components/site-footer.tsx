import Link from "next/link";
import { AtSign, Mail, MapPin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/50">
      <div className="container-artanity grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Link href="/" className="font-display text-3xl font-semibold tracking-tight">
            artanity<span className="text-accent">.</span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            An artisan house for handcrafted purses, paper goods and thoughtful gifts — made slowly,
            made personal.
          </p>
        </div>

        <div className="space-y-3">
          <p className="eyebrow">Explore</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="#collections" className="hover:text-accent">Collections</Link></li>
            <li><Link href="#craft" className="hover:text-accent">Our Craft</Link></li>
            <li><Link href="#custom" className="hover:text-accent">Custom Orders</Link></li>
            <li><Link href="#wholesale" className="hover:text-accent">Wholesale</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <p className="eyebrow">For Business</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Bulk &amp; corporate gifting</li>
            <li>Approved wholesale pricing</li>
            <li>Custom brand packaging</li>
            <li>GST invoices</li>
          </ul>
        </div>

        <div className="space-y-3">
          <p className="eyebrow">Connect</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Mail className="size-4 text-accent" /> hello@artanity.in</li>
            <li className="flex items-center gap-2"><AtSign className="size-4 text-accent" /> @artanity.studio</li>
            <li className="flex items-center gap-2"><MapPin className="size-4 text-accent" /> Crafted in India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-artanity flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 artanity. Handcrafted with care.</span>
          <span>Small batch · Personalised · Retail &amp; Wholesale</span>
        </div>
      </div>
    </footer>
  );
}
