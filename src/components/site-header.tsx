import Link from "next/link";
import { Button } from "@/components/ui/button";
import { NavLinks } from "@/components/nav-links";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="bg-brown py-1.5 text-center text-xs text-[#f7f4ee]/85">
        Handcrafted in small batches · Retail and wholesale enquiries
      </div>
      <div className="border-b border-brown/15 bg-brown-tint">
        <div className="container-artanity flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-[1.9rem] font-medium leading-none tracking-tight text-brown"
          >
            artanity<span className="text-accent">.</span>
          </Link>

          <NavLinks />

          <Button
            asChild
            size="sm"
            variant="outline"
            className="rounded-md border-brown/30 bg-transparent text-brown hover:bg-brown hover:text-[#f7f4ee]"
          >
            <Link href="#contact">Enquire</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
