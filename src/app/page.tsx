import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Gift,
  HandHeart,
  Mail,
  PackageCheck,
  PenTool,
  Sparkles,
  Store,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const collections = [
  {
    name: "Handbags & Purses",
    tagline: "Carry a little story",
    description:
      "Hand-stitched shoulder bags, structured totes and evening clutches in small-batch leather and fabric.",
    image: "/images/collection-purses.svg",
    note: "Personalisation available",
  },
  {
    name: "Stationery",
    tagline: "Paper with a soul",
    description:
      "Handbound journals, desk notebooks, artisan pens and letter-writing kits for everyday rituals.",
    image: "/images/collection-stationery.svg",
    note: "Embossing & custom sets",
  },
  {
    name: "Handcrafted Gifts",
    tagline: "Made to be kept",
    description:
      "Keepsake boxes, curated hampers and engraved trays finished with ribbon and handwritten notes.",
    image: "/images/collection-gifts.svg",
    note: "Gift-ready packaging",
  },
  {
    name: "Custom Creations",
    tagline: "Your idea, our hands",
    description:
      "Bespoke purses and one-of-a-kind pieces made to your colour, material, monogram and occasion.",
    image: "/images/collection-custom.svg",
    note: "Made to order",
  },
];

const craftPillars = [
  {
    icon: HandHeart,
    title: "Made by hand, in small batches",
    text: "Every stitch, fold and finish is done by artisans — never mass-produced. Small runs mean better attention to detail and less waste.",
  },
  {
    icon: Sparkles,
    title: "Personal, down to the last detail",
    text: "Choose your finish, colour and monogram on select pieces. Your order is crafted around the choices you make, not pulled off a shelf.",
  },
  {
    icon: Store,
    title: "One house, retail & wholesale",
    text: "Buy a single keepsake for yourself or stock our collections in your boutique. Approved wholesale partners get tiered pricing and MOQs.",
  },
];

const customSteps = [
  {
    step: "01",
    title: "Choose your piece",
    text: "Pick from our customisable purses, journals or gift boxes and select the finish you love.",
  },
  {
    step: "02",
    title: "Add your options",
    text: "Select colours, materials and add a monogram or note right on the product page — with clear pricing upfront.",
  },
  {
    step: "03",
    title: "We craft & dispatch",
    text: "Our makers hand-finish your piece, pack it with care and send it to your door with tracking.",
  },
];

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="container-artanity grid gap-12 py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
          <div className="space-y-7">
            <Badge
              variant="outline"
              className="rounded-full border-accent/40 bg-accent/5 px-3 py-1 text-accent"
            >
              Artisan house · Retail &amp; Wholesale
            </Badge>

            <h1 className="font-display text-5xl leading-[1.04] tracking-tight text-foreground sm:text-6xl lg:text-[4.6rem]">
              Made by hand,
              <br />
              <span className="italic text-accent">kept for years.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              <strong className="font-semibold text-foreground">artanity</strong> creates custom
              ladies&apos; purses, handbags, stationery and handcrafted gifts — made slowly,
              personalised thoughtfully, and available for both individual and wholesale orders.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="rounded-full">
                <Link href="#collections">
                  Explore Collections <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="#wholesale">Wholesale Enquiries</Link>
              </Button>
            </div>

            <div className="flex flex-wrap gap-x-7 gap-y-3 pt-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="size-4 text-accent" /> Personalisation
              </span>
              <span className="inline-flex items-center gap-2">
                <PackageCheck className="size-4 text-accent" /> Pan-India delivery
              </span>
              <span className="inline-flex items-center gap-2">
                <Store className="size-4 text-accent" /> Retail &amp; B2B
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-border bg-secondary shadow-sm">
              <Image
                src="/images/hero-purse.svg"
                alt="Hand-stitched artanity shoulder bag"
                width={600}
                height={720}
                priority
                className="h-[400px] w-full object-cover sm:h-[500px]"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden w-40 overflow-hidden rounded-xl border border-border bg-card shadow-lg sm:block">
              <Image
                src="/images/hero-journal.svg"
                alt="Handbound artanity journal"
                width={420}
                height={420}
                className="h-36 w-full object-cover"
              />
            </div>
            <div className="absolute -top-5 -right-4 hidden w-36 overflow-hidden rounded-xl border border-border bg-card shadow-lg sm:block">
              <Image
                src="/images/hero-gift.svg"
                alt="Handwrapped artanity gift box"
                width={420}
                height={420}
                className="h-32 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Craft strip */}
      <section className="border-b border-border bg-secondary/40">
        <div className="container-artanity grid gap-4 py-6 text-center text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase sm:grid-cols-4">
          <span>Small-batch leather &amp; fabric</span>
          <span>Handbound paper goods</span>
          <span>Custom monograms &amp; gifting</span>
          <span>Wholesale ready</span>
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="container-artanity scroll-mt-24 py-20 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <p className="eyebrow">What we make</p>
            <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
              Four worlds, one handcrafted standard.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            From everyday carry to meaningful gifting, every piece carries the same patience and
            care.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((item) => (
            <Card
              key={item.name}
              className="group overflow-hidden rounded-xl border-border/80 bg-card transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={480}
                  height={360}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <CardHeader className="space-y-1 pb-3 pt-5">
                <p className="font-display text-lg italic text-accent">{item.tagline}</p>
                <CardTitle className="text-2xl">{item.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pb-6">
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                <Separator />
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground">{item.note}</span>
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                  >
                    Enquire <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Our craft */}
      <section id="craft" className="scroll-mt-24 border-y border-border bg-secondary/30">
        <div className="container-artanity grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:py-24">
          <div className="space-y-5">
            <p className="eyebrow">Our craft</p>
            <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              A slower way to make beautiful things.
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              We started artanity to bring back the feeling of owning something made with intention —
              a bag whose stitches you can trace, a journal that opens flat, a gift that carries a
              handwritten note.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Each piece is created in small batches with honest materials, then finished by hand.
              That means slight variations, real character, and something worth keeping.
            </p>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="#contact">Talk to our studio <ArrowRight /></Link>
            </Button>
          </div>

          <div className="space-y-4">
            {craftPillars.map((pillar) => (
              <Card key={pillar.title} className="rounded-xl border-border/80 bg-card">
                <CardContent className="flex gap-4 p-6">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <pillar.icon className="size-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-2xl font-semibold">{pillar.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Custom orders */}
      <section id="custom" className="scroll-mt-24 bg-primary text-primary-foreground">
        <div className="container-artanity py-20 sm:py-24">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              Custom orders
            </p>
            <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
              Personal, without the back-and-forth.
            </h2>
            <p className="text-base leading-relaxed text-primary-foreground/75">
              Pick your options on the product page — finish, colour, monogram or gift note — and
              see the price before you add to cart. We take it from there.
            </p>
          </div>

          <div className="mt-12 grid gap-8 border-t border-primary-foreground/15 pt-10 md:grid-cols-3">
            {customSteps.map((item) => (
              <div key={item.step} className="space-y-3">
                <span className="font-display text-4xl text-gold">{item.step}</span>
                <h3 className="font-display text-2xl font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-primary-foreground/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Retail & Wholesale */}
      <section id="wholesale" className="container-artanity scroll-mt-24 py-20 sm:py-24">
        <div className="space-y-3 text-center">
          <p className="eyebrow">How we work with you</p>
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
            One piece or one thousand.
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted-foreground">
            Whether you&apos;re gifting someone special or curating shelves for your store, artanity
            is built to work at your scale.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Card className="rounded-xl border-border bg-card">
            <CardHeader className="space-y-2 pb-4">
              <div className="flex size-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Gift className="size-5" />
              </div>
              <CardTitle>For retail customers</CardTitle>
              <p className="font-display text-lg italic text-accent">Thoughtful, one-of-a-kind</p>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>• Handcrafted pieces in limited batches</p>
              <p>• Monograms, initials &amp; handwritten gift notes</p>
              <p>• Gift-ready wrapping and careful packing</p>
              <p>• Pan-India shipping with order updates</p>
            </CardContent>
          </Card>

          <Card className="rounded-xl border-border bg-secondary/60">
            <CardHeader className="space-y-2 pb-4">
              <div className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Store className="size-5" />
              </div>
              <CardTitle>For wholesale partners</CardTitle>
              <p className="font-display text-lg italic text-accent">Made for your boutique</p>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>• Approved-account wholesale pricing &amp; MOQs</p>
              <p>• Consistent small-batch supply across categories</p>
              <p>• Custom branding &amp; corporate gifting options</p>
              <p>• GST invoices and bulk order support</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="scroll-mt-24 border-t border-border bg-secondary/40">
        <div className="container-artanity flex flex-col items-center gap-6 py-16 text-center sm:py-20">
          <div className="flex size-12 items-center justify-center rounded-full bg-accent/10 text-accent">
            <PenTool className="size-5" />
          </div>
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
            Let&apos;s make something together.
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            For wholesale applications, bulk gifting or a bespoke idea you have in mind, write to us
            — we&apos;d love to hear it.
          </p>
          <Button asChild size="lg" className="rounded-full">
            <a href="mailto:hello@artanity.in">
              <Mail /> hello@artanity.in
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
