"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const plate = plateRef.current;
    const caption = captionRef.current;
    if (!section || !text || !plate || !caption) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / rect.height));

      plate.style.transform = `translate3d(0, ${progress * 22}px, 0) scale(${1 - progress * 0.03})`;
      text.style.transform = `translate3d(0, ${-progress * 18}px, 0)`;
      caption.style.opacity = `${1 - progress * 0.85}`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          text.style.transform = "";
          plate.style.transform = "";
          caption.style.opacity = "";
        }
      },
      { threshold: 0 }
    );
    sectionObserver.observe(section);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      sectionObserver.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="border-b border-border">
      <div className="container-artanity grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
        <div ref={textRef} className="space-y-8">
          <p className="text-xs text-muted-foreground">Handcrafted in India · Retail and wholesale</p>

          <h1 className="font-display text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-foreground sm:text-6xl lg:text-[3.75rem]">
            Custom purses, handbound paper and gifts, made by hand
          </h1>

          <p className="max-w-[36rem] text-lg leading-7 text-muted-foreground">
            artanity makes small-batch handbags, stationery and keepsakes for people who want
            something personal, and for boutiques looking for pieces with a story.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-md">
              <Link href="#collections">Explore collections</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-md">
              <Link href="#wholesale">Wholesale enquiries</Link>
            </Button>
          </div>
        </div>

        <figure className="animate-plate-reveal space-y-3">
          <div className="overflow-hidden rounded-xl">
            <div ref={plateRef} className="will-change-transform">
              <Image
                src="/images/hero-purse.svg"
                alt="Hand-stitched terracotta leather shoulder bag with a brass clasp and visible waxed-thread seams"
                width={640}
                height={720}
                priority
                className="h-[420px] w-full object-cover sm:h-[540px]"
              />
            </div>
          </div>
          <figcaption
            ref={captionRef}
            className="flex items-baseline justify-between text-xs text-muted-foreground"
          >
            <span>Plate 01 — saddle-stitched shoulder bag, vegetable-tanned leather</span>
            <span className="tabular-nums">artanity studio</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
