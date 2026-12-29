import { prisma } from "@/lib/prisma";

export async function getStoreCategories() {
  return prisma.category.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getStoreProducts(categorySlug?: string) {
  return prisma.product.findMany({
    where: {
      isActive: true,
      ...(categorySlug ? { category: { slug: categorySlug, isActive: true } } : {}),
    },
    include: {
      category: {
        select: { name: true, slug: true },
      },
      options: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
        select: { id: true, kind: true, name: true },
      },
    },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "asc" }, { name: "asc" }],
  });
}

export type StoreProduct = Awaited<ReturnType<typeof getStoreProducts>>[number];
