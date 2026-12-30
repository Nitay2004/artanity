import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { CategoryForm } from "@/components/admin/category-form";

export const metadata: Metadata = {
  title: "Edit category",
};

export const instant = false;

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function EditCategoryPage(props: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="h-72 animate-pulse rounded-xl border border-border bg-brown-tint/20" />
      }
    >
      <EditCategoryContent params={props.params} />
    </Suspense>
  );
}

async function EditCategoryContent({ params }: { params: PageProps["params"] }) {
  const { id } = await params;
  await requireAdminPage();

  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) notFound();

  return (
    <CategoryForm
      initialValues={{
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description ?? "",
        imageUrl: category.imageUrl ?? "",
        sortOrder: String(category.sortOrder),
        isActive: category.isActive,
      }}
    />
  );
}
