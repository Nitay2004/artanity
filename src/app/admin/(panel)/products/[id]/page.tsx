import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin-auth";
import { ProductForm } from "@/components/admin/product-form";
import { paiseToRupeesInput } from "@/lib/admin/validation";
import type { ProductFormValues } from "@/lib/admin/types";

export const metadata: Metadata = {
  title: "Edit product",
};

export const instant = false;

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function EditProductPage(props: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="h-96 animate-pulse rounded-xl border border-border bg-brown-tint/20" />
      }
    >
      <EditProductContent params={props.params} />
    </Suspense>
  );
}

async function EditProductContent({ params }: { params: PageProps["params"] }) {
  const { id } = await params;
  await requireAdminPage();

  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: {
        options: {
          orderBy: { sortOrder: "asc" },
          include: {
            choices: { orderBy: { sortOrder: "asc" } },
          },
        },
        wholesaleTiers: {
          orderBy: { minQuantity: "asc" },
        },
      },
    }),
    prisma.category.findMany({
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      select: { id: true, name: true },
    }),
  ]);

  if (!product) notFound();

  const initialValues: ProductFormValues = {
    id: product.id,
    categoryId: product.categoryId,
    name: product.name,
    slug: product.slug,
    shortDescription: product.shortDescription ?? "",
    description: product.description,
    materialsText: product.materials.join("\n"),
    dimensions: product.dimensions ?? "",
    careInstructions: product.careInstructions ?? "",
    images: product.images,
    basePrice: paiseToRupeesInput(product.basePrice),
    compareAtPrice: paiseToRupeesInput(product.compareAtPrice),
    stock: String(product.stock),
    madeToOrder: product.madeToOrder,
    leadTimeDays: product.leadTimeDays ? String(product.leadTimeDays) : "",
    isCustomizable: product.isCustomizable,
    isFeatured: product.isFeatured,
    isActive: product.isActive,
    wholesaleEnabled: product.wholesaleEnabled,
    wholesaleMoq: String(product.wholesaleMoq),
    options: product.options.map((option) => ({
      name: option.name,
      kind: option.kind,
      required: option.required,
      priceDelta: paiseToRupeesInput(option.priceDelta),
      maxLength: option.maxLength ? String(option.maxLength) : "",
      choices: option.choices.map((choice) => ({
        label: choice.label,
        priceDelta: paiseToRupeesInput(choice.priceDelta),
        swatchHex: choice.swatchHex ?? "",
      })),
    })),
    wholesaleTiers: product.wholesaleTiers.map((tier) => ({
      minQuantity: String(tier.minQuantity),
      unitPrice: paiseToRupeesInput(tier.unitPrice),
    })),
  };

  return <ProductForm categories={categories} initialValues={initialValues} />;
}
