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
        className={`mx-auto transition-[max-width,margin,border-radius,background-color,border-color,box-shadow] duration-300 ease-out motion-reduce:transition-none ${
          condensed
            ? "mt-2 max-w-fit rounded-lg border border-transparent bg-transparent shadow-none"
            : "max-w-full rounded-none border-b border-brown/15 bg-brown-tint"
        }`}
      >
        <div
          className={`container-artanity items-center gap-4 transition-[height] duration-300 ease-out motion-reduce:transition-none ${
            condensed
              ? "flex h-12 justify-center px-4"
              : "grid h-16 grid-cols-[1fr_auto_1fr]"
          }`}
        >
          <Link
            href="/"
            className={`col-start-1 justify-self-start font-display font-medium leading-none tracking-tight text-brown transition-[font-size,opacity] duration-300 ease-out motion-reduce:transition-none ${
              condensed
                ? "hidden text-[1.6rem]"
                : "text-[1.9rem] opacity-100"
            }`}
          >
            artanity<span className="text-accent">.</span>
          </Link>

          <div className={condensed ? "" : "col-start-2"}>
            <NavLinks condensed={condensed} />
          </div>

          <div
            className={`col-start-3 justify-self-end transition-opacity duration-200 motion-reduce:transition-none ${
              condensed ? "hidden" : "opacity-100"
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
