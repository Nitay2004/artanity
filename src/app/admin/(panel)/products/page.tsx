import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductListClient } from "@/components/admin/product-list-client";

export const metadata: Metadata = {
  title: "Products admin",
};

export const instant = false;

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

function firstString(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default function AdminProductsPage(props: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="h-72 animate-pulse rounded-xl border border-border bg-brown-tint/20" />
      }
    >
      <ProductsContent searchParams={props.searchParams} />
    </Suspense>
  );
}

async function ProductsContent({ searchParams }: { searchParams: PageProps["searchParams"] }) {
  await requireAdminPage();
  const params = await searchParams;

  const q = firstString(params.q).trim();
  const categoryId = firstString(params.category).trim();
  const statusRaw = firstString(params.status).trim();
  const status = statusRaw === "active" || statusRaw === "inactive" ? statusRaw : "";

  const where = {
    ...(categoryId ? { categoryId } : {}),
    ...(status ? { isActive: status === "active" } : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q, mode: "insensitive" as const } },
            { shortDescription: { contains: q, mode: "insensitive" as const } },
            { description: { contains: q, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [categories, products] = await Promise.all([
    prisma.category.findMany({
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      select: { id: true, name: true },
    }),
    prisma.product.findMany({
      where,
      orderBy: [{ createdAt: "desc" }],
      include: {
        category: { select: { name: true } },
        _count: { select: { options: true } },
      },
    }),
  ]);

  const selectClass =
    "h-8 rounded-lg border border-input bg-[#fdfbf7] px-2.5 text-xs text-foreground outline-none focus-visible:border-ring";

  return (
    <div className="space-y-4">
      {params.saved === "1" ? (
        <div className="rounded-lg border border-[#6f7d63]/30 bg-[#6f7d63]/10 px-4 py-3 text-sm text-[#4b5942]">
          Product saved successfully. Active products appear on{" "}
          <Link href="/shop" className="underline" target="_blank">
            /shop
          </Link>
          .
        </div>
      ) : null}

      <form
        method="get"
        action="/admin/products"
        className="flex flex-wrap items-end gap-3 rounded-xl border border-border bg-[#fdfbf7] p-4"
      >
        <div className="min-w-[200px] flex-1 space-y-1">
          <label htmlFor="admin-product-q" className="text-xs text-muted-foreground">
            Search by name or description
          </label>
          <Input
            id="admin-product-q"
            name="q"
            defaultValue={q}
            placeholder="Search products..."
            className="h-8 bg-[#fdfbf7] text-xs"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="admin-product-category" className="text-xs text-muted-foreground">
            Category
          </label>
          <select id="admin-product-category" name="category" defaultValue={categoryId} className={selectClass}>
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="admin-product-status" className="text-xs text-muted-foreground">
            Status
          </label>
          <select id="admin-product-status" name="status" defaultValue={status} className={selectClass}>
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Hidden / draft</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Button type="submit" size="sm" className="bg-brown text-[#f7f4ee] hover:bg-brown/90">
            Filter
          </Button>
          <Button asChild size="sm" variant="outline" className="bg-transparent">
            <Link href="/admin/products">Reset</Link>
          </Button>
        </div>
      </form>

      <ProductListClient
        products={products.map((product) => ({
          id: product.id,
          name: product.name,
          slug: product.slug,
          categoryName: product.category.name,
          image: product.images[0] ?? null,
          basePrice: product.basePrice,
          stock: product.stock,
          madeToOrder: product.madeToOrder,
          isActive: product.isActive,
          isCustomizable: product.isCustomizable,
          isFeatured: product.isFeatured,
          optionCount: product._count.options,
        }))}
      />
    </div>
  );
}
