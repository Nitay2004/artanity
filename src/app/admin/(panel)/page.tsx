import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Check, FolderTree, Layers, Package, Palette, Plus, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Admin dashboard",
};

export const instant = false;

const HOMEPAGE_CATEGORY_SLUGS = [
  { label: "Custom purses", slug: "custom-purses" },
  { label: "Handbags", slug: "handbags" },
  { label: "Stationery", slug: "stationery" },
  { label: "Handcrafted gifts", slug: "handcrafted-gifts" },
];

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="h-96 animate-pulse rounded-xl border border-border bg-brown-tint/20" />
      }
    >
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  await requireAdminPage();

  const [
    totalCategories,
    activeCategories,
    totalProducts,
    activeProducts,
    customizableProducts,
    outOfStockProducts,
    matchedSlugs,
    recentProducts,
  ] = await Promise.all([
    prisma.category.count(),
    prisma.category.count({ where: { isActive: true } }),
    prisma.product.count(),
    prisma.product.count({ where: { isActive: true } }),
    prisma.product.count({ where: { isCustomizable: true } }),
    prisma.product.count({ where: { stock: 0, madeToOrder: false } }),
    prisma.category.findMany({
      where: { slug: { in: HOMEPAGE_CATEGORY_SLUGS.map((s) => s.slug) } },
      select: { slug: true },
    }),
    prisma.product.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { category: { select: { name: true } } },
    }),
  ]);

  const existingSlugs = new Set(matchedSlugs.map((c) => c.slug));

  const cards = [
    {
      label: "Categories",
      value: totalCategories,
      detail: `${activeCategories} active on store`,
      href: "/admin/categories",
      icon: FolderTree,
    },
    {
      label: "Products",
      value: totalProducts,
      detail: `${activeProducts} active on store`,
      href: "/admin/products",
      icon: Package,
    },
    {
      label: "Customisable products",
      value: customizableProducts,
      detail: "Marked customisable",
      href: "/admin/products",
      icon: Palette,
    },
    {
      label: "Out of stock",
      value: outOfStockProducts,
      detail: "Stock 0 and not made to order",
      href: "/admin/products",
      icon: TriangleAlert,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-[#fdfbf7] p-5 sm:p-6">
        <div>
          <h1 className="font-display text-3xl font-medium text-brown sm:text-4xl">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            All numbers below are live counts from your Neon database — no dummy data.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" className="bg-transparent">
            <Link href="/admin/categories/new">
              <Plus className="size-4" />
              Add category
            </Link>
          </Button>
          <Button asChild className="bg-brown text-[#f7f4ee] hover:bg-brown/90">
            <Link href="/admin/products/new">
              <Plus className="size-4" />
              Add product
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="rounded-xl border border-border bg-[#fdfbf7] p-5 transition-colors hover:border-brown/40"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{card.label}</p>
                <Icon className="size-4 text-brown/60" />
              </div>
              <p className="mt-3 font-display text-4xl font-medium tabular-nums text-brown">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{card.detail}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-[#fdfbf7] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-medium text-brown">
              Homepage &quot;Shop now&quot; categories
            </h2>
            <Layers className="size-4 text-brown/60" />
          </div>
          <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
            Your landing page has 4 &quot;Shop now&quot; buttons. They open{" "}
            <code>/shop?category=&lt;slug&gt;</code>. Create categories with these exact slugs if you
            want each button to land directly on its matching products (otherwise &quot;All pieces&quot; still works).
          </p>

          <ul className="mt-4 space-y-2">
            {HOMEPAGE_CATEGORY_SLUGS.map((item) => {
              const exists = existingSlugs.has(item.slug);
              return (
                <li
                  key={item.slug}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border bg-[#f7f4ee] px-3.5 py-2.5 text-sm"
                >
                  <div>
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="font-mono text-xs text-muted-foreground">{item.slug}</p>
                  </div>
                  {exists ? (
                    <span className="inline-flex items-center gap-1 rounded bg-[#6f7d63]/15 px-2.5 py-1 text-xs text-[#4b5942]">
                      <Check className="size-3" />
                      Created
                    </span>
                  ) : (
                    <Link
                      href="/admin/categories/new"
                      className="rounded bg-brown-tint/60 px-2.5 py-1 text-xs text-brown hover:bg-brown-tint"
                    >
                      Not created yet → Add
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-[#fdfbf7] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-medium text-brown">Recent products</h2>
            <Link href="/admin/products" className="text-xs text-brown hover:underline">
              View all →
            </Link>
          </div>

          {recentProducts.length === 0 ? (
            <div className="mt-4 rounded-lg border border-dashed border-border bg-[#f7f4ee] p-6 text-center">
              <p className="text-sm text-muted-foreground">No products added yet.</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Order: add categories first, then add products with photos, prices and options.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {recentProducts.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between gap-3 py-3 text-sm"
                >
                  <div>
                    <Link
                      href={`/admin/products/${product.id}`}
                      className="font-medium text-foreground hover:text-brown hover:underline"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {product.category.name} · {product.isActive ? "Active" : "Hidden"}
                    </p>
                  </div>
                  <span className="tabular-nums text-brown">{formatPrice(product.basePrice)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
