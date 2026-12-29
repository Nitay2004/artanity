import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/store/product-card";
import { getStoreCategories, getStoreProducts } from "@/lib/queries/store";

export const metadata: Metadata = {
  title: "Shop the store",
  description:
    "Browse artanity's handcrafted purses, handbags, stationery and gifts. Personalise finishes, monograms and gift notes.",
};

type ShopPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <section className="py-10 lg:py-14">
      <div className="container-artanity">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Back to home
        </Link>

        <div className="mt-5 max-w-2xl space-y-3">
          <p className="text-xs text-muted-foreground">artanity store · Retail & wholesale</p>
          <h1 className="font-display text-4xl font-medium leading-tight tracking-[-0.01em] text-foreground sm:text-5xl">
            Pieces made by hand, finished for you
          </h1>
          <p className="text-sm leading-6 text-muted-foreground">
            Choose a category below. Customisable pieces take your colour, monogram and gift note
            options on the product page.
          </p>
        </div>

        <Suspense fallback={<ShopSkeleton />}>
          <ShopResults searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}

async function ShopResults({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const rawCategory = params.category;
  const categoryParam = typeof rawCategory === "string" ? rawCategory : undefined;

  const [categories, products] = await Promise.all([
    getStoreCategories(),
    getStoreProducts(categoryParam),
  ]);

  const activeCategory = categories.find((category) => category.slug === categoryParam);

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2 border-b border-border pb-6">
        <Link
          href="/shop"
          scroll={false}
          className={`rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
            !activeCategory
              ? "border-brown bg-brown text-[#f7f4ee]"
              : "border-border bg-card text-brown hover:bg-brown-tint"
          }`}
        >
          All pieces
        </Link>

        {categories.map((category) => {
          const isActive = category.slug === activeCategory?.slug;
          return (
            <Link
              key={category.id}
              href={`/shop?category=${category.slug}`}
              scroll={false}
              className={`rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? "border-brown bg-brown text-[#f7f4ee]"
                  : "border-border bg-card text-brown hover:bg-brown-tint"
              }`}
            >
              {category.name}
            </Link>
          );
        })}
      </div>

      <div className="mt-6 flex items-baseline justify-between gap-4">
        <div>
          {activeCategory ? (
            <p className="max-w-2xl text-sm text-muted-foreground">{activeCategory.description}</p>
          ) : null}
        </div>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
          {products.length} {products.length === 1 ? "piece" : "pieces"}
        </p>
      </div>

      {products.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-border bg-card p-10 text-center">
          <p className="font-display text-2xl text-foreground">No pieces here just yet</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try another category or browse the full collection.
          </p>
          <Link
            href="/shop"
            scroll={false}
            className="mt-5 inline-block rounded-md border border-brown/30 px-4 py-2 text-xs font-medium text-brown hover:bg-brown hover:text-[#f7f4ee]"
          >
            Show all pieces
          </Link>
        </div>
      )}
    </div>
  );
}

function ShopSkeleton() {
  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2 border-b border-border pb-6">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-9 w-24 animate-pulse rounded-md bg-brown-tint/60" />
        ))}
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="aspect-[4/5] animate-pulse bg-brown-tint/50" />
            <div className="space-y-3 p-5">
              <div className="h-3 w-20 animate-pulse rounded bg-brown-tint/60" />
              <div className="h-5 w-3/4 animate-pulse rounded bg-brown-tint/60" />
              <div className="h-4 w-1/3 animate-pulse rounded bg-brown-tint/60" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
