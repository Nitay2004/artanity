import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdminPage } from "@/lib/admin-auth";
import { CategoryForm } from "@/components/admin/category-form";

export const metadata: Metadata = {
  title: "Add category",
};

export const instant = false;

export default function NewCategoryPage() {
  return (
    <Suspense
      fallback={
        <div className="h-72 animate-pulse rounded-xl border border-border bg-brown-tint/20" />
      }
    >
      <NewCategoryContent />
    </Suspense>
  );
}

async function NewCategoryContent() {
  await requireAdminPage();
  return <CategoryForm />;
}
