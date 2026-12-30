"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteProduct, setProductActive } from "@/lib/actions/admin-products";
import { formatPrice } from "@/lib/format";

export type ProductListItem = {
  id: string;
  name: string;
  slug: string;
  categoryName: string;
  image: string | null;
  basePrice: number;
  stock: number;
  madeToOrder: boolean;
  isActive: boolean;
  isCustomizable: boolean;
  isFeatured: boolean;
  optionCount: number;
};

export function ProductListClient({ products }: { products: ProductListItem[] }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleDelete(product: ProductListItem) {
    const confirmed = window.confirm(
      `Delete product "${product.name}"? This removes it from your store permanently. (Past order records keep their snapshot.)`
    );
    if (!confirmed) return;

    setError(null);
    setBusyId(product.id);
    startTransition(async () => {
      try {
        const result = await deleteProduct(product.id);
        if (result.error) setError(result.error);
        else router.refresh();
      } catch {
        setError("Could not delete product — please log in again and retry.");
      } finally {
        setBusyId(null);
      }
    });
  }

  function handleToggleActive(product: ProductListItem) {
    setError(null);
    setBusyId(product.id);
    startTransition(async () => {
      try {
        const result = await setProductActive(product.id, !product.isActive);
        if (result.error) setError(result.error);
        else router.refresh();
      } catch {
        setError("Could not update product — please log in again and retry.");
      } finally {
        setBusyId(null);
      }
    });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-brown sm:text-4xl">Products</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {products.length} {products.length === 1 ? "product" : "products"} matching current view
          </p>
        </div>
        <Button asChild className="bg-brown text-[#f7f4ee] hover:bg-brown/90">
          <Link href="/admin/products/new">
            <Plus className="size-4" />
            Add product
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

      {products.length === 0 ? (
        <div className="rounded-xl border border-border bg-[#fdfbf7] p-10 text-center">
          <p className="font-display text-2xl text-brown">No products found</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Add your real products here — photos from your device, pricing, stock, custom options and wholesale tiers.
          </p>
          <Button asChild className="mt-5 bg-brown text-[#f7f4ee] hover:bg-brown/90">
            <Link href="/admin/products/new">Add product</Link>
          </Button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-[#fdfbf7]">
          <ul className="divide-y divide-border">
            {products.map((product) => {
              const rowBusy = isPending && busyId === product.id;
              return (
                <li
                  key={product.id}
                  className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between sm:px-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative aspect-square size-20 shrink-0 overflow-hidden rounded-lg border border-border bg-secondary">
                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          unoptimized
                          sizes="80px"
                          className="object-cover"
                        />
                      ) : null}
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium text-foreground">{product.name}</p>
                        {product.isActive ? (
                          <span className="rounded bg-[#6f7d63]/15 px-2 py-0.5 text-[11px] text-[#4b5942]">
                            Active
                          </span>
                        ) : (
                          <span className="rounded bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                            Draft / hidden
                          </span>
                        )}
                        {product.isFeatured ? (
                          <span className="rounded bg-brown-tint px-2 py-0.5 text-[11px] text-brown">
                            Featured
                          </span>
                        ) : null}
                        {product.isCustomizable ? (
                          <span className="rounded bg-accent/10 px-2 py-0.5 text-[11px] text-accent">
                            Customisable
                          </span>
                        ) : null}
                      </div>

                      <p className="text-xs text-muted-foreground">
                        {product.categoryName} · <span className="font-mono">{product.slug}</span>
                      </p>

                      <p className="text-sm font-medium text-brown tabular-nums">
                        {formatPrice(product.basePrice)}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {product.madeToOrder
                          ? "Made to order"
                          : product.stock <= 0
                            ? "Out of stock"
                            : `Stock: ${product.stock}`}{" "}
                        · {product.optionCount}{" "}
                        {product.optionCount === 1 ? "custom option" : "custom options"}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 self-end lg:self-auto">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={rowBusy}
                      onClick={() => handleToggleActive(product)}
                      className="bg-transparent"
                    >
                      {product.isActive ? "Hide" : "Activate"}
                    </Button>

                    <Button asChild size="sm" variant="outline" className="bg-transparent">
                      <Link href={`/admin/products/${product.id}`}>
                        <Pencil className="size-3.5" />
                        Edit
                      </Link>
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      variant="destructive"
                      disabled={rowBusy}
                      onClick={() => handleDelete(product)}
                    >
                      <Trash2 className="size-3.5" />
                      {rowBusy ? "Working..." : "Delete"}
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
