"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { StitchLine } from "@/components/stitch-line";

type CollectionItem = {
  name: string;
  slug: string;
  description: string;
  detail: string;
  image: string;
};

const collections: CollectionItem[] = [
  {
    name: "Custom purses",
    slug: "custom-purses",
    description:
      "Saddle-stitched shoulder bags and evening clutches in vegetable-tanned leather, finished to your colour and initials.",
    detail: "Finish and monogram options",
    image: "/images/collection-purses.svg",
  },
  {
    name: "Handbags",
    slug: "handbags",
    description:
      "Structured totes and everyday carry in small-batch leather and handloom fabric, built for years of use.",
    detail: "Small-batch runs",
    image: "/images/hero-purse.svg",
  },
  {
    name: "Stationery",
    slug: "stationery",
    description:
      "Handbound journals with cotton-rag pages, desk notebooks, turned wooden pens and wax-seal letter kits.",
    detail: "Cover cloth and embossing",
    image: "/images/collection-stationery.svg",
  },
  {
    name: "Handcrafted gifts",
    slug: "handcrafted-gifts",
    description:
      "Keepsake boxes, curated hampers and engraved trays finished with a fabric ribbon and a handwritten card.",
    detail: "Gift notes and ribbon choices",
    image: "/images/collection-gifts.svg",
  },
];

export function HorizontalShowcase() {
  const outerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    const progress = progressRef.current;
    if (!outer || !track || !progress) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      if (window.innerWidth < 768) {
        track.style.transform = "";
        progress.style.transform = "scaleX(1)";
        return;
      }
      const rect = outer.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, -rect.top / travel));
      const distance = Math.max(0, track.scrollWidth - window.innerWidth + 48);

      track.style.transform = `translate3d(${-ratio * distance}px, 0, 0)`;
      progress.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={outerRef}
      id="collections"
      className="showcase-outer relative scroll-mt-28 md:h-[320vh]"
    >
      <StitchLine />
      <div className="showcase-sticky flex flex-col justify-center overflow-x-clip py-12 md:sticky md:top-0 md:h-screen md:py-10">
        <div className="container-artanity">
          <p className="section-label">
            <span className="tabular-nums text-accent">01</span> &nbsp;/&nbsp; Collections
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium leading-tight tracking-[-0.01em] sm:text-4xl lg:text-5xl">
            Four categories, each finished by hand
          </h2>
          <div className="mt-4 h-px w-full bg-border">
            <div
              ref={progressRef}
              className="h-px w-full origin-left scale-x-0 bg-accent motion-reduce:scale-x-100"
            />
          </div>
        </div>

        <div
          ref={trackRef}
          className="showcase-track mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 will-change-transform md:overflow-visible md:pb-0 md:px-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))]"
        >
          {collections.map((item, index) => (
            <article
              key={item.name}
              className="w-[82vw] max-w-[560px] shrink-0 snap-start overflow-hidden rounded-xl border border-border bg-card sm:w-[62vw] lg:w-[42vw]"
            >
              <div className="h-48 overflow-hidden bg-secondary sm:h-52 lg:h-56">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={640}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-2 p-6">
                <p className="text-xs tabular-nums text-muted-foreground">
                  0{index + 1} / 04
                </p>
                <h3 className="text-lg font-medium text-foreground">{item.name}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{item.description}</p>
                <div className="flex items-end justify-between gap-4 pt-2">
                  <p className="text-xs text-muted-foreground">{item.detail}</p>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="shrink-0 rounded-md border-brown/30 bg-transparent text-brown hover:bg-brown hover:text-[#f7f4ee]"
                  >
                    <Link href={`/shop?category=${item.slug}`}>
                      Shop now <ArrowRight className="size-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
