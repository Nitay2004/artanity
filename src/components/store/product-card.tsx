import Image from "next/image";
import { formatPrice } from "@/lib/format";
import type { StoreProduct } from "@/lib/queries/store";

export function ProductCard({ product }: { product: StoreProduct }) {
  const imageSrc = product.images[0] ?? "/images/hero-purse.svg";
  const isOutOfStock = !product.madeToOrder && product.stock <= 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-200 hover:border-brown/40">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover"
        />
        {product.isCustomizable && product.options.length > 0 ? (
          <span className="absolute left-3 top-3 rounded-md bg-[#f7f4ee]/95 px-2.5 py-1 text-xs text-brown shadow-xs">
            Customisable
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col space-y-2 p-5">
        <p className="text-xs text-muted-foreground">{product.category.name}</p>
        <h3 className="font-display text-xl font-medium leading-snug text-foreground">
          {product.name}
        </h3>
        {product.shortDescription ? (
          <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
            {product.shortDescription}
          </p>
        ) : null}

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="text-base font-medium text-foreground tabular-nums">
              {product.isCustomizable ? (
                <span className="mr-1 text-xs font-normal text-muted-foreground">From</span>
              ) : null}
              {formatPrice(product.basePrice)}
            </p>
            {product.compareAtPrice ? (
              <p className="text-xs text-muted-foreground line-through tabular-nums">
                {formatPrice(product.compareAtPrice)}
              </p>
            ) : null}
          </div>

          <p className="text-right text-xs text-muted-foreground">
            {product.madeToOrder
              ? `Made to order · ${product.leadTimeDays ?? 7}d`
              : isOutOfStock
                ? "Sold out"
                : "In stock"}
          </p>
        </div>
      </div>
    </article>
  );
}
