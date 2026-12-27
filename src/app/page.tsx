import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/hero-section";
import { HorizontalShowcase } from "@/components/horizontal-showcase";
import { StickyStory } from "@/components/sticky-story";
import { StitchLine } from "@/components/stitch-line";

const customSteps = [
  {
    step: "01",
    title: "Choose a piece",
    text: "Browse the customisable purses, journals and gift boxes, then pick the finish you want.",
  },
  {
    step: "02",
    title: "Add your options",
    text: "Select colours, materials and a monogram or gift note on the product page with clear pricing.",
  },
  {
    step: "03",
    title: "We make and dispatch",
    text: "Your piece is finished by hand, packed with care and sent with order updates.",
  },
];

export default function LandingPage() {
  return (
    <>
      <HeroSection />

      {/* Materials, in sentence case */}
      <section>
        <StitchLine />
        <div className="container-artanity py-5 text-center text-xs text-muted-foreground sm:text-sm">
          Vegetable-tanned leather · Cotton-rag paper · Waxed thread · Brass hardware
        </div>
      </section>

      <HorizontalShowcase />
      <StickyStory />

      {/* Custom order steps: dark brown band */}
      <section id="custom" className="scroll-mt-28 bg-brown text-[#f7f4ee]">
        <div className="container-artanity py-20 lg:py-24">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs text-[#f7f4ee]/60">
              <span className="tabular-nums text-[#d8a27e]">03</span> &nbsp;/&nbsp; Custom orders
            </p>
            <h2 className="font-display text-4xl font-medium leading-tight tracking-[-0.01em] sm:text-5xl">
              Choose the options, see the price, add to cart
            </h2>
            <p className="text-sm leading-6 text-[#f7f4ee]/70">
              Personalisation lives on the product page itself — no separate quote thread for the
              standard options.
            </p>
          </div>

          <div className="mt-12 grid gap-8 border-t border-[#f7f4ee]/20 pt-10 md:grid-cols-3">
            {customSteps.map((item) => (
              <div key={item.step} className="space-y-3">
                <span className="text-xs tabular-nums text-[#d8a27e]">{item.step}</span>
                <h3 className="text-base font-medium text-[#f7f4ee]">{item.title}</h3>
                <p className="text-sm leading-6 text-[#f7f4ee]/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Retail and wholesale: two columns divided by a hairline */}
      <section id="wholesale" className="container-artanity scroll-mt-28 py-20 lg:py-24">
        <div className="max-w-2xl space-y-4">
          <p className="section-label">
            <span className="tabular-nums text-accent">04</span> &nbsp;/&nbsp; Who we make for
          </p>
          <h2 className="font-display text-4xl font-medium leading-tight tracking-[-0.01em] sm:text-5xl">
            One piece, or a full boutique shelf
          </h2>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="space-y-4">
            <h3 className="text-base font-medium">Retail</h3>
            <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
              <li>Handcrafted pieces in limited batches</li>
              <li>Monograms, initials and handwritten gift notes</li>
              <li>Gift-ready wrapping and careful packing</li>
              <li>Order updates from our studio to your door</li>
            </ul>
          </div>

          <div className="space-y-4 md:border-l md:border-border md:pl-16">
            <h3 className="text-base font-medium">Wholesale</h3>
            <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
              <li>Tiered pricing for approved wholesale accounts</li>
              <li>Minimum order quantities per product</li>
              <li>Consistent supply across all four collections</li>
              <li>Bulk gifting and custom packaging enquiries</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Enquiries: left aligned, one action */}
      <section id="contact" className="scroll-mt-28">
        <StitchLine />
        <div className="container-artanity grid gap-8 py-20 sm:grid-cols-12 sm:items-center lg:py-24">
          <div className="space-y-4 sm:col-span-8">
            <p className="section-label">
              <span className="tabular-nums text-accent">05</span> &nbsp;/&nbsp; Enquiries
            </p>
            <h2 className="font-display text-4xl font-medium leading-tight tracking-[-0.01em] sm:text-5xl">
              Write to us for custom orders or wholesale
            </h2>
            <p className="text-sm leading-6 text-muted-foreground">
              Tell us what you have in mind, or share your store details for a wholesale
              conversation. hello@artanity.in · @artanity.studio
            </p>
          </div>
          <div className="sm:col-span-4 sm:justify-self-end">
            <Button asChild size="lg" className="rounded-md">
              <a href="mailto:hello@artanity.in">Email the studio</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
