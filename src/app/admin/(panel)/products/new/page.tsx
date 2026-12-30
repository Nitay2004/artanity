import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { ProductForm } from "@/components/admin/product-form";

export const metadata: Metadata = {
  title: "Add product",
};

export const instant = false;

export default function NewProductPage() {
  return (
    <Suspense
      fallback={
        <div className="h-96 animate-pulse rounded-xl border border-border bg-brown-tint/20" />
      }
    >
      <NewProductContent />
    </Suspense>
  );
}

async function NewProductContent() {
  await requireAdminPage();

  const categories = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: { id: true, name: true },
  });

  if (categories.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-[#fdfbf7] p-8 text-center">
        <h1 className="font-display text-3xl font-medium text-brown">Add a category first</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Every product belongs to a category. Create at least one category (e.g. Handbags or Custom
          Purses), then come back here to add your product.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild className="bg-brown text-[#f7f4ee] hover:bg-brown/90">
            <Link href="/admin/categories/new">Create a category</Link>
          </Button>
          <Button asChild variant="outline" className="bg-transparent">
            <Link href="/admin/categories">View categories</Link>
          </Button>
        </div>
      </div>
    );
  }

  return <ProductForm categories={categories} />;
}
