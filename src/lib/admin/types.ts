export type CategoryFormValues = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  sortOrder: string;
  isActive: boolean;
};

export type OptionChoiceValues = {
  label: string;
  priceDelta: string;
  swatchHex: string;
};

export type ProductOptionValues = {
  name: string;
  kind: "CHOICE" | "TEXT";
  required: boolean;
  priceDelta: string;
  maxLength: string;
  choices: OptionChoiceValues[];
};

export type WholesaleTierValues = {
  minQuantity: string;
  unitPrice: string;
};

export type ProductFormValues = {
  id?: string;
  categoryId: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  materialsText: string;
  dimensions: string;
  careInstructions: string;
  images: string[];
  basePrice: string;
  compareAtPrice: string;
  stock: string;
  madeToOrder: boolean;
  leadTimeDays: string;
  isCustomizable: boolean;
  isFeatured: boolean;
  isActive: boolean;
  wholesaleEnabled: boolean;
  wholesaleMoq: string;
  options: ProductOptionValues[];
  wholesaleTiers: WholesaleTierValues[];
};

export type CategoryOption = {
  id: string;
  name: string;
};

export type ActionMessage = {
  error?: string;
};
