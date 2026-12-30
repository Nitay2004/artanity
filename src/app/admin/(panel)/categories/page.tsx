import type { Metadata } from "next";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { CategoryListClient } from "@/components/admin/category-list-client";

export const metadata: Metadata = {
  title: "Categories admin",
};

export const instant = false;

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default function AdminCategoriesPage(props: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="h-72 animate-pulse rounded-xl border border-border bg-brown-tint/20" />
      }
    >
      <CategoriesContent searchParams={props.searchParams} />
    </Suspense>
  );
}

async function CategoriesContent({ searchParams }: { searchParams: PageProps["searchParams"] }) {
  await requireAdminPage();

  const [params, categories] = await Promise.all([
    searchParams,
    prisma.category.findMany({
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      include: { _count: { select: { products: true } } },
    }),
  ]);

  return (
    <div className="space-y-4">
      {params.saved === "1" ? (
        <div className="rounded-lg border border-[#6f7d63]/30 bg-[#6f7d63]/10 px-4 py-3 text-sm text-[#4b5942]">
          Category saved successfully.
        </div>
      ) : null}

      <CategoryListClient
        categories={categories.map((category) => ({
          id: category.id,
          name: category.name,
          slug: category.slug,
          imageUrl: category.imageUrl,
          sortOrder: category.sortOrder,
          isActive: category.isActive,
          productCount: category._count.products,
        }))}
      />
    </div>
  );
}
