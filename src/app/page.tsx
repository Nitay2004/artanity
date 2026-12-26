import Image from "next/image";
import Link from "next/link";
import { HandHeart, PenLine, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StitchLine } from "@/components/stitch-line";

const collections = [
  {
    name: "Handbags and purses",
    description:
      "Saddle-stitched shoulder bags, structured totes and evening clutches in vegetable-tanned leather and handloom fabric.",
    detail: "Finish and monogram options on select pieces",
    image: "/images/collection-purses.svg",
    span: "md:col-span-7",
  },
  {
    name: "Stationery",
    description:
      "Handbound journals with cotton-rag pages, desk notebooks, turned wooden pens and wax-seal letter kits.",
    detail: "Cover cloth and embossing options",
    image: "/images/collection-stationery.svg",
    span: "md:col-span-5",
  },
  {
    name: "Handcrafted gifts",
    description:
      "Keepsake boxes, curated hampers and engraved trays finished with a fabric ribbon and a handwritten card.",
    detail: "Gift notes and ribbon choices",
    image: "/images/collection-gifts.svg",
    span: "md:col-span-5",
  },
  {
    name: "Custom creations",
    description:
      "Bespoke purses and one-of-a-kind gifts made around your colour, material, initials and occasion.",
    detail: "Choose options on the product page",
    image: "/images/collection-custom.svg",
    span: "md:col-span-7",
  },
];

const craftPillars = [
  {
    icon: HandHeart,
    title: "Cut, stitched and finished by hand",
    text: "Small batches let our makers burnish edges, saddle-stitch seams and check every clasp before it leaves the table.",
  },
  {
    icon: PenLine,
    title: "Personal details, chosen by you",
    text: "Pick a leather finish, a cover cloth or a monogram on select pieces and see the final price before adding to cart.",
  },
  {
    icon: Store,
    title: "For one piece or a boutique shelf",
    text: "The same small-batch standards apply whether you order a single gift or enquire about wholesale supply.",
  },
];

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
      {/* Hero: asymmetric split, one solid product plate */}
      <section className="border-b border-border">
        <div className="container-artanity grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24">
          <div className="space-y-8">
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
              <Image
                src="/images/hero-purse.svg"
                alt="Hand-stitched terracotta leather shoulder bag with a brass clasp and visible waxed-thread seams"
                width={640}
                height={720}
                priority
                className="h-[420px] w-full object-cover sm:h-[540px]"
              />
            </div>
            <figcaption className="flex items-baseline justify-between text-xs text-muted-foreground">
              <span>Plate 01 — saddle-stitched shoulder bag, vegetable-tanned leather</span>
              <span className="tabular-nums">artanity studio</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Materials, in sentence case */}
      <section>
        <StitchLine />
        <div className="container-artanity py-5 text-center text-xs text-muted-foreground sm:text-sm">
          Vegetable-tanned leather · Cotton-rag paper · Waxed thread · Brass hardware
        </div>
      </section>

      {/* Collections: varied rhythm, no hover scale, no repeated CTA rows */}
      <section id="collections" className="container-artanity scroll-mt-28 py-20 lg:py-24">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-8">
            <p className="section-label"><span className="tabular-nums text-accent">01</span> &nbsp;/&nbsp; Collections</p>
            <h2 className="font-display text-4xl font-medium leading-tight tracking-[-0.01em] sm:text-5xl">
              Four categories, each finished by hand
            </h2>
          </div>
          <p className="text-sm leading-6 text-muted-foreground lg:col-span-4">
            Small runs across leather, paper and gifting. Every piece can be ordered on its own or
            enquired about in bulk.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {collections.map((item) => (
            <Card
              key={item.name}
              className={`${item.span} overflow-hidden rounded-xl border-border transition-colors duration-150 hover:border-foreground/20`}
            >
              <div className="aspect-[16/9] overflow-hidden bg-secondary">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={480}
                  height={360}
                  className="h-full w-full object-cover"
                />
              </div>
              <CardContent className="space-y-2 p-6">
                <h3 className="text-lg font-medium text-foreground">{item.name}</h3>
                <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
                <p className="text-xs text-muted-foreground">{item.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Our craft: quiet 16px icons in one aligned column */}
      <section id="craft" className="scroll-mt-28">
        <StitchLine />
        <div className="container-artanity grid gap-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="space-y-5 lg:col-span-5">
            <p className="section-label"><span className="tabular-nums text-accent">02</span> &nbsp;/&nbsp; Our craft</p>
            <h2 className="font-display text-4xl font-medium leading-tight tracking-[-0.01em] sm:text-5xl">
              Small batches, stitched and bound by hand
            </h2>
            <p className="text-sm leading-6 text-secondary-foreground">
              We started artanity around the feeling of owning something made with intention: a bag
              whose stitches you can trace, a journal that opens flat, a gift that arrives with a
              note written by hand.
            </p>
            <p className="text-sm leading-6 text-muted-foreground">
              Each run is kept small so materials and finish stay consistent, and so a personal
              detail is never treated as an afterthought.
            </p>
          </div>

          <div className="space-y-8 lg:col-span-6 lg:col-start-7">
            {craftPillars.map((pillar) => (
              <div key={pillar.title} className="flex gap-4">
                <pillar.icon className="mt-0.5 size-4 shrink-0 stroke-[1.5] text-muted-foreground" />
                <div className="space-y-1.5">
                  <h3 className="text-sm font-medium text-foreground">{pillar.title}</h3>
                  <p className="text-sm leading-6 text-muted-foreground">{pillar.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom order steps: second rich moment, quiet type */}
      <section id="custom" className="scroll-mt-28 bg-brown text-[#f7f4ee]">
        <div className="container-artanity py-20 lg:py-24">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs text-[#f7f4ee]/60"><span className="tabular-nums text-[#d8a27e]">03</span> &nbsp;/&nbsp; Custom orders</p>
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
          <p className="section-label"><span className="tabular-nums text-accent">04</span> &nbsp;/&nbsp; Who we make for</p>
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
            <p className="section-label"><span className="tabular-nums text-accent">05</span> &nbsp;/&nbsp; Enquiries</p>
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
