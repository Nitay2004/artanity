"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { StitchLine } from "@/components/stitch-line";

const storySteps = [
  {
    number: "01",
    title: "Handpicked materials",
    text: "Vegetable-tanned leather that burnishes with use, cotton-rag paper that opens flat, waxed thread and solid brass hardware. We choose materials you can recognise by touch.",
    detail: "Small-batch leather and fabric · Handbound paper",
    image: "/images/collection-purses.svg",
    alt: "Terracotta leather handbag with visible saddle stitching",
  },
  {
    number: "02",
    title: "Custom branding and personal details",
    text: "Choose a finish, a cover cloth, a monogram or a handwritten note. Personalisation sits right on the product page with clear pricing — no separate quote thread for standard options.",
    detail: "Monograms, initials and gift notes",
    image: "/images/collection-custom.svg",
    alt: "Custom crafted artanity piece with brass and leather details",
  },
  {
    number: "03",
    title: "Retail and wholesale, from the same table",
    text: "Order a single keepsake for yourself or enquire about stocking our collections in your boutique. Approved wholesale accounts get tiered pricing and minimum order quantities.",
    detail: "Retail orders · Approved wholesale accounts",
    image: "/images/collection-gifts.svg",
    alt: "Handwrapped artanity gift box with ribbon",
  },
];

export function StickyStory() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const steps = stepRefs.current.filter((step): step is HTMLDivElement => step !== null);
    if (steps.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (!visible) return;
        const index = steps.indexOf(visible.target as HTMLDivElement);
        if (index !== -1) setActive(index);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0 }
    );

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="craft" className="scroll-mt-28">
      <StitchLine />
      <div className="container-artanity grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="lg:col-span-5">
          <div className="sticky top-28 space-y-4">
            <p className="section-label">
              <span className="tabular-nums text-accent">02</span> &nbsp;/&nbsp; Our craft
            </p>
            <h2 className="font-display text-4xl font-medium leading-tight tracking-[-0.01em] sm:text-5xl">
              Small batches, stitched and bound by hand
            </h2>

            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-secondary">
              {storySteps.map((step, index) => (
                <Image
                  key={step.number}
                  src={step.image}
                  alt={step.alt}
                  width={480}
                  height={360}
                  aria-hidden={active !== index}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                    active === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>

            <p className="text-xs text-muted-foreground">
              <span className="tabular-nums text-accent">{storySteps[active].number}</span>
              &nbsp; / &nbsp;
              {storySteps[active].detail}
            </p>
          </div>
        </div>

        <div className="space-y-0 lg:col-span-6 lg:col-start-7">
          {storySteps.map((step, index) => (
            <div
              key={step.number}
              ref={(element) => {
                stepRefs.current[index] = element;
              }}
              className="flex min-h-[72vh] flex-col justify-center border-b border-border py-12 last:border-b-0"
            >
              <p className="text-xs tabular-nums text-muted-foreground">{step.number} / 03</p>
              <h3 className="mt-3 font-display text-3xl font-medium leading-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
