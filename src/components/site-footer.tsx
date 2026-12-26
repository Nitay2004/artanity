import Link from "next/link";
import { AtSign, Mail, MapPin } from "lucide-react";
import { StitchLine } from "@/components/stitch-line";

export function SiteFooter() {
  return (
    <footer className="bg-brown text-[#f7f4ee]">
      <div className="container-artanity grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <Link href="/" className="font-display text-4xl font-medium leading-none tracking-tight">
            artanity<span className="text-[#d8a27e]">.</span>
          </Link>
          <p className="max-w-sm text-sm leading-6 text-[#f7f4ee]/70">
            Handcrafted purses, handbound paper and thoughtful gifts, made in small batches.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-2">
          <p className="text-xs text-[#f7f4ee]/50">Explore</p>
          <ul className="space-y-2 text-sm text-[#f7f4ee]/80">
            <li><Link href="#collections" className="transition-colors duration-150 hover:text-[#f7f4ee]">Collections</Link></li>
            <li><Link href="#craft" className="transition-colors duration-150 hover:text-[#f7f4ee]">Our craft</Link></li>
            <li><Link href="#custom" className="transition-colors duration-150 hover:text-[#f7f4ee]">Custom orders</Link></li>
            <li><Link href="#wholesale" className="transition-colors duration-150 hover:text-[#f7f4ee]">Wholesale</Link></li>
          </ul>
        </div>

        <div className="space-y-3 lg:col-span-2">
          <p className="text-xs text-[#f7f4ee]/50">For business</p>
          <ul className="space-y-2 text-sm text-[#f7f4ee]/80">
            <li>Bulk and corporate gifting</li>
            <li>Wholesale enquiries</li>
            <li>Custom orders</li>
            <li>Boutique supply</li>
          </ul>
        </div>

        <div className="space-y-3 lg:col-span-3">
          <p className="text-xs text-[#f7f4ee]/50">Connect</p>
          <ul className="space-y-2 text-sm text-[#f7f4ee]/80">
            <li className="flex items-center gap-2"><Mail className="size-4 stroke-[1.5] text-[#f7f4ee]/60" /> hello@artanity.in</li>
            <li className="flex items-center gap-2"><AtSign className="size-4 stroke-[1.5] text-[#f7f4ee]/60" /> @artanity.studio</li>
            <li className="flex items-center gap-2"><MapPin className="size-4 stroke-[1.5] text-[#f7f4ee]/60" /> Made in India</li>
          </ul>
        </div>
      </div>
      <StitchLine light />
      <div className="container-artanity flex flex-col gap-2 py-5 text-xs text-[#f7f4ee]/55 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 artanity. Handcrafted with care.</span>
        <span>Small batches · Personal options · Retail and wholesale</span>
      </div>
    </footer>
  );
}
