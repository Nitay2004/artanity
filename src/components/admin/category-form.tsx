"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { saveCategory } from "@/lib/actions/admin-categories";
import type { CategoryFormValues } from "@/lib/admin/types";
import { slugify } from "@/lib/admin/validation";

const HOMEPAGE_SLUGS = [
  { label: "Custom purses", slug: "custom-purses" },
  { label: "Handbags", slug: "handbags" },
  { label: "Stationery", slug: "stationery" },
  { label: "Handcrafted gifts", slug: "handcrafted-gifts" },
];

type CategoryFormProps = {
  initialValues?: CategoryFormValues;
};

export function CategoryForm({ initialValues }: CategoryFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<CategoryFormValues>(
    initialValues ?? {
      name: "",
      slug: "",
      description: "",
      imageUrl: "",
      sortOrder: "0",
      isActive: true,
    }
  );
  const [slugTouched, setSlugTouched] = useState(Boolean(initialValues));
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const errorRef = useRef<HTMLDivElement>(null);

  function update<K extends keyof CategoryFormValues>(key: K, value: CategoryFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      try {
        const result = await saveCategory(values);
        if (result.error) {
          setError(result.error);
          requestAnimationFrame(() =>
            errorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
          );
          return;
        }
        router.push("/admin/categories?saved=1");
        router.refresh();
      } catch {
        setError(
          "Could not save category — your admin session may have expired. Log in again at /admin/login."
        );
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/categories"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-brown"
          >
            <ArrowLeft className="size-3.5" />
            Back to categories
          </Link>
          <h1 className="mt-2 font-display text-3xl font-medium text-brown sm:text-4xl">
            {initialValues?.id ? "Edit category" : "Add a category"}
          </h1>
        </div>
      </div>

      {error ? (
        <div
          ref={errorRef}
          className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      <div className="space-y-6 rounded-xl border border-border bg-[#fdfbf7] p-5 sm:p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="category-name">
              Category name <span className="text-accent">*</span>
            </Label>
            <Input
              id="category-name"
              value={values.name}
              onChange={(e) => {
                const name = e.target.value;
                setValues((prev) => ({
                  ...prev,
                  name,
                  slug: slugTouched ? prev.slug : slugify(name),
                }));
              }}
              placeholder="e.g. Handbags"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category-slug">Slug (URL key)</Label>
            <Input
              id="category-slug"
              value={values.slug}
              onChange={(e) => {
                setSlugTouched(true);
                update("slug", e.target.value);
              }}
              placeholder="e.g. handbags"
            />
            <p className="text-xs text-muted-foreground">
              Used in store links: <span className="font-mono">/shop?category={values.slug || "slug"}</span>
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-[#f7f4ee] p-3.5">
          <p className="text-xs font-medium text-brown">
            Homepage &quot;Shop now&quot; button slugs (optional shortcut — click to fill slug)
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            If you want a category to open from a homepage &quot;Shop now&quot; button, give that category
            its matching slug:
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {HOMEPAGE_SLUGS.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => {
                  setSlugTouched(true);
                  setValues((prev) => ({
                    ...prev,
                    slug: item.slug,
                    name: prev.name || item.label,
                  }));
                }}
                className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                  values.slug === item.slug
                    ? "border-brown bg-brown text-[#f7f4ee]"
                    : "border-brown/25 bg-[#fdfbf7] text-brown hover:bg-brown-tint/40"
                }`}
              >
                {item.label} → {item.slug}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="category-description">Description (optional)</Label>
          <Textarea
            id="category-description"
            rows={3}
            value={values.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Short line shown at the top of this category in the store"
          />
        </div>

        <div className="space-y-2">
          <Label>Category image (optional)</Label>
          <ImageUploadField
            images={values.imageUrl ? [values.imageUrl] : []}
            onChange={(next) => update("imageUrl", next[0] ?? "")}
            maxCount={1}
            hint="Optional image for this category. Product cards use each product's own photos."
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="category-sort">Sort order</Label>
            <Input
              id="category-sort"
              type="number"
              min={0}
              step={1}
              value={values.sortOrder}
              onChange={(e) => update("sortOrder", e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Lower numbers appear first in the store&apos;s category buttons (0 comes before 1).
            </p>
          </div>

          <div className="flex items-start gap-3 pt-2">
            <input
              id="category-active"
              type="checkbox"
              checked={values.isActive}
              onChange={(e) => update("isActive", e.target.checked)}
              className="mt-1 size-4 accent-[#2e221a]"
            />
            <div>
              <Label htmlFor="category-active" className="cursor-pointer">
                Active (visible on store)
              </Label>
              <p className="mt-1 text-xs text-muted-foreground">
                Turn off to hide the category and its products from /shop without deleting them.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="submit"
          disabled={isPending}
          className="bg-brown px-6 text-[#f7f4ee] hover:bg-brown/90"
        >
          {isPending
            ? "Saving..."
            : initialValues?.id
              ? "Save changes"
              : "Create category"}
        </Button>
        <Button asChild type="button" variant="outline" className="bg-transparent">
          <Link href="/admin/categories">Cancel</Link>
        </Button>
      </div>
    </form>
  );
}
