"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { NavLinks } from "@/components/nav-links";

export function SiteHeader() {
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full ${
        condensed ? "mix-blend-difference" : ""
      }`}
    >
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
          condensed ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
        }`}
      >
        <div className="overflow-hidden">
          <div className="bg-brown py-1.5 text-center text-xs text-[#f7f4ee]/85">
            Handcrafted in small batches · Retail and wholesale enquiries
          </div>
        </div>
      </div>

      <div
        className={`mx-auto transition-[max-width,margin,border-radius,background-color,border-color,box-shadow] duration-500 ease-out motion-reduce:transition-none ${
          condensed
            ? "mt-2 max-w-[520px] rounded-lg border border-transparent bg-transparent shadow-none"
            : "max-w-[1920px] rounded-none border-b border-brown/15 bg-brown-tint"
        }`}
      >
        <div
          className={`container-artanity flex items-center justify-between gap-4 transition-[height,padding] duration-500 ease-out motion-reduce:transition-none ${
            condensed ? "h-12 px-4" : "h-16"
          }`}
        >
          <Link
            href="/"
            className={`font-display font-medium leading-none tracking-tight text-brown transition-[max-width,opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
              condensed
                ? "pointer-events-none max-w-0 overflow-hidden opacity-0 -translate-x-2 text-[1.6rem]"
                : "max-w-[200px] opacity-100 translate-x-0 text-[1.9rem]"
            }`}
          >
            artanity<span className="text-accent">.</span>
          </Link>

          <div className="mx-auto">
            <NavLinks condensed={condensed} />
          </div>

          <div
            className={`transition-[max-width,opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
              condensed
                ? "pointer-events-none max-w-0 overflow-hidden opacity-0 translate-x-2"
                : "max-w-[140px] opacity-100 translate-x-0"
            }`}
          >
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
      </div>
    </header>
  );
}
