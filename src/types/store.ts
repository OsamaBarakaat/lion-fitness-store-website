export type Locale = "en" | "ar";

export type ProductVertical = "supplements" | "healthy_meals" | "equipment";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface SubCategoryItem {
  slug: string;
  label: LocalizedText;
}

export interface Category {
  id: string;
  slug: string;
  name: LocalizedText;
  vertical: ProductVertical | "deals" | "bundles";
  iconName: string;
  railIconImage?: string;
  image: string;
  count: number;
  featuredOnHome?: boolean;
  promoTitle?: LocalizedText;
  subcategories?: SubCategoryItem[];
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  country: LocalizedText;
  logoText: string;
  logoImage?: string;
  accentColor: string;
  productCount: number;
}

export interface OriginCountry {
  code: string;
  name: LocalizedText;
  flag: string;
  count: number;
}

export interface NutritionRow {
  nutrient: LocalizedText;
  per100g: string;
  perServing: string;
  dailyValue?: string;
}

export interface SupplementNutritionFacts {
  servingSize: string;
  servingsPerContainer: number;
  rows: NutritionRow[];
  ingredients: LocalizedText;
}

export interface MealMacros {
  portionWeight: string;
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
  fiberGrams: number;
  sugarGrams: number;
  allergens: LocalizedText;
  heatingInstructions: LocalizedText;
  ingredients: LocalizedText;
}

export interface EquipmentSpecs {
  material: LocalizedText;
  dimensions: string;
  weightOrCapacity: string;
  warranty: LocalizedText;
  includedAccessories: LocalizedText;
  usageLevel: LocalizedText;
}

export interface ProductVariant {
  id: string;
  label: LocalizedText;
  sku: string;
  price: number;
  salePrice?: number;
  stock: number;
  swatchColor?: string;
  nutritionFacts?: SupplementNutritionFacts;
  mealMacros?: MealMacros;
  equipmentSpecs?: EquipmentSpecs;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  verifiedPurchase: boolean;
  variantLabel?: string;
  comment: LocalizedText;
  images?: string[];
}

export interface BranchStock {
  branchId: string;
  inStock: boolean;
  quantity: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  vertical: ProductVertical;
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  categorySlug: string;
  categoryName: LocalizedText;
  brandSlug: string;
  brandName: string;
  originCode: string;
  originName: LocalizedText;
  originFlag: string;
  price: number;
  salePrice?: number;
  discountPercent?: number;
  isHotDeal?: boolean;
  isNewArrival?: boolean;
  isBundle?: boolean;
  bundleBadge?: LocalizedText;
  tags: string[];
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  formation?: LocalizedText;
  serving?: string;
  weight?: string;
  barcode?: string;
  variants: ProductVariant[];
  defaultNutrition?: SupplementNutritionFacts;
  defaultMacros?: MealMacros;
  defaultEquipmentSpecs?: EquipmentSpecs;
  reviews: ProductReview[];
  branchStock: BranchStock[];
}

export interface StoreBranch {
  id: string;
  slug: string;
  city: LocalizedText;
  name: LocalizedText;
  address: LocalizedText;
  phone: string;
  hours: LocalizedText;
  mapsUrl: string;
  supportsPickup: boolean;
  supportsInstallments: boolean;
}

export interface CartItem {
  productId: string;
  variantId?: string;
  slug: string;
  name: LocalizedText;
  variantLabel?: LocalizedText;
  image: string;
  unitPrice: number;
  originalPrice?: number;
  quantity: number;
  vertical: ProductVertical;
}

export interface ShippingZone {
  id: string;
  name: LocalizedText;
  eta: LocalizedText;
  fee: number;
}
