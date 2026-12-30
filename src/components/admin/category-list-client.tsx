"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteCategory } from "@/lib/actions/admin-categories";

export type CategoryListItem = {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
  productCount: number;
};

export function CategoryListClient({ categories }: { categories: CategoryListItem[] }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleDelete(category: CategoryListItem) {
    if (category.productCount > 0) {
      setError(
        `"${category.name}" has ${category.productCount} ${category.productCount === 1 ? "product" : "products"} in it. Move or delete those products first — or edit the category and turn off Active to hide it from the store.`
      );
      return;
    }

    const confirmed = window.confirm(
      `Delete category "${category.name}"? This cannot be undone.`
    );
    if (!confirmed) return;

    setError(null);
    setDeletingId(category.id);
    startTransition(async () => {
      try {
        const result = await deleteCategory(category.id);
        if (result.error) {
          setError(result.error);
        } else {
          router.refresh();
        }
      } catch {
        setError("Could not delete category — please log in again and retry.");
      } finally {
        setDeletingId(null);
      }
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-brown sm:text-4xl">Categories</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {categories.length} {categories.length === 1 ? "category" : "categories"} in your store
          </p>
        </div>
        <Button asChild className="bg-brown text-[#f7f4ee] hover:bg-brown/90">
          <Link href="/admin/categories/new">
            <Plus className="size-4" />
            Add category
          </Link>
        </Button>
      </div>

      {error ? (
        <div className="flex items-start justify-between gap-4 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            className="shrink-0 text-xs underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {categories.length === 0 ? (
        <div className="rounded-xl border border-border bg-[#fdfbf7] p-10 text-center">
          <p className="font-display text-2xl text-brown">No categories yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Create your categories first (for example Handbags, Custom Purses, Stationery, Gifts).
            Each product you add will belong to one of these categories.
          </p>
          <Button asChild className="mt-5 bg-brown text-[#f7f4ee] hover:bg-brown/90">
            <Link href="/admin/categories/new">Create first category</Link>
          </Button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-[#fdfbf7]">
          <ul className="divide-y divide-border">
            {categories.map((category) => (
              <li
                key={category.id}
                className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="flex items-center gap-4">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-border bg-secondary">
                    {category.imageUrl ? (
                      <Image
                        src={category.imageUrl}
                        alt={category.name}
                        fill
                        unoptimized
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center font-display text-lg text-brown/60">
                        {category.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-foreground">{category.name}</p>
                      {category.isActive ? (
                        <span className="rounded bg-[#6f7d63]/15 px-2 py-0.5 text-[11px] text-[#4b5942]">
                          Active
                        </span>
                      ) : (
                        <span className="rounded bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                          Hidden
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                      /shop?category={category.slug}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {category.productCount} {category.productCount === 1 ? "product" : "products"} ·
                      Sort order {category.sortOrder}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="bg-transparent"
                  >
                    <Link href={`/admin/categories/${category.id}`}>
                      <Pencil className="size-3.5" />
                      Edit
                    </Link>
                  </Button>

                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    disabled={isPending && deletingId === category.id}
                    onClick={() => handleDelete(category)}
                  >
                    <Trash2 className="size-3.5" />
                    {isPending && deletingId === category.id ? "Deleting..." : "Delete"}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
