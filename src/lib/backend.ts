import {
  Brand,
  Category,
  Product,
  ProductVariant,
  StoreBranch,
  ShippingZone,
} from "@/types/store";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export interface ApiHeroSlide {
  id: string;
  image: string;
  alt: { en: string; ar: string };
  href: string;
  badge: { en: string; ar: string };
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  cta: { en: string; ar: string };
}

export interface ApiSliderItem {
  id: string;
  textEn: string;
  textAr: string;
  highlightEn?: string | null;
  highlightAr?: string | null;
  linkUrl?: string | null;
  position: string;
  isVisible: boolean;
}

export interface ApiSiteSettings {
  storeNameEn: string;
  storeNameAr: string;
  slogan: string;
  phoneDisplay: string;
  phoneRaw: string;
  email: string;
  locationNameEn: string;
  locationNameAr: string;
  mapsUrl: string;
  whatsappUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  youtubeUrl?: string | null;
  freeShippingThreshold: number;
  shippingZones?: ShippingZone[];
  showPreloader?: boolean;
  showHeroCarousel: boolean;
  showAnnouncementSlider: boolean;
  announcementSliderSpeed: number;
  showPromoPosters: boolean;
  showCategoriesCarousel: boolean;
  showTopOffers: boolean;
  showGoalStacks: boolean;
  showKitchenSpotlight: boolean;
  showEquipmentSpotlight: boolean;
  showNewArrivals: boolean;
  showBrandsSection: boolean;
  showBranchSection: boolean;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export function mapApiCategory(c: any): Category {
  return {
    id: c.id,
    slug: c.slug,
    name: { en: c.nameEn, ar: c.nameAr },
    vertical: c.vertical,
    iconName: c.iconName || "Package",
    railIconImage: c.railIconImage || undefined,
    image: c.image,
    count: c.count ?? 0,
    featuredOnHome: c.featuredOnHome ?? true,
    promoTitle: c.promoTitleEn
      ? { en: c.promoTitleEn, ar: c.promoTitleAr || c.promoTitleEn }
      : undefined,
    subcategories: Array.isArray(c.subcategories)
      ? c.subcategories.map((s: any) => ({
          slug: c.slug,
          label: { en: s.labelEn, ar: s.labelAr },
        }))
      : [],
  };
}

export function mapApiBrand(b: any): Brand {
  return {
    id: b.id,
    slug: b.slug,
    name: b.name,
    country: { en: b.countryEn, ar: b.countryAr },
    logoText: b.logoText,
    logoImage: b.logoImage || undefined,
    accentColor: b.accentColor || "#D9FF00",
    productCount: b.productCount ?? 0,
  };
}

export function mapApiBranch(b: any): StoreBranch {
  return {
    id: b.id,
    slug: b.slug,
    city: { en: b.cityEn, ar: b.cityAr },
    name: { en: b.nameEn, ar: b.nameAr },
    address: { en: b.addressEn, ar: b.addressAr },
    phone: b.phone,
    hours: { en: b.hoursEn, ar: b.hoursAr },
    mapsUrl: b.mapsUrl,
    supportsPickup: Boolean(b.supportsPickup),
    supportsInstallments: Boolean(b.supportsInstallments),
  };
}

export function mapApiProduct(p: any): Product {
  const variants: ProductVariant[] = Array.isArray(p.variants)
    ? p.variants.map((v: any) => ({
        id: v.id,
        label: { en: v.labelEn, ar: v.labelAr },
        sku: v.sku,
        price: v.price,
        salePrice: v.salePrice ?? undefined,
        stock: v.stock ?? 0,
        swatchColor: v.swatchColor || undefined,
        nutritionFacts: v.nutritionFacts || undefined,
        mealMacros: v.mealMacros || undefined,
        equipmentSpecs: v.equipmentSpecs || undefined,
      }))
    : [];

  return {
    id: p.id,
    slug: p.slug,
    sku: p.sku,
    vertical: p.vertical,
    name: { en: p.nameEn, ar: p.nameAr },
    shortDescription: { en: p.shortDescriptionEn, ar: p.shortDescriptionAr },
    description: { en: p.descriptionEn, ar: p.descriptionAr },
    categorySlug: p.category?.slug || "",
    categoryName: {
      en: p.category?.nameEn || "",
      ar: p.category?.nameAr || "",
    },
    brandSlug: p.brand?.slug || "",
    brandName: p.brand?.name || "",
    originCode: p.originCode || "US",
    originName: {
      en: p.origin?.nameEn || "United States",
      ar: p.origin?.nameAr || "الولايات المتحدة",
    },
    originFlag: p.origin?.flag || "🇺🇸",
    price: p.price,
    salePrice: p.salePrice ?? undefined,
    discountPercent: p.discountPercent ?? undefined,
    isHotDeal: Boolean(p.isHotDeal),
    isNewArrival: Boolean(p.isNewArrival),
    isBundle: Boolean(p.isBundle),
    bundleBadge: p.bundleBadgeEn
      ? { en: p.bundleBadgeEn, ar: p.bundleBadgeAr || p.bundleBadgeEn }
      : undefined,
    tags: p.tags || [],
    images: p.images || [],
    rating: p.rating ?? 5.0,
    reviewCount: p.reviewCount ?? 0,
    stock: p.stock ?? 0,
    formation: p.formationEn
      ? { en: p.formationEn, ar: p.formationAr || p.formationEn }
      : undefined,
    serving: p.serving || undefined,
    weight: p.weight || undefined,
    barcode: p.barcode || undefined,
    variants,
    defaultNutrition: p.defaultNutrition || undefined,
    defaultMacros: p.defaultMacros || undefined,
    defaultEquipmentSpecs: p.defaultEquipmentSpecs || undefined,
    reviews: Array.isArray(p.reviews)
      ? p.reviews.map((r: any) => ({
          id: r.id,
          author: r.author,
          rating: r.rating,
          date: r.date,
          verifiedPurchase: r.verifiedPurchase,
          variantLabel: r.variantLabel || undefined,
          comment: { en: r.commentEn, ar: r.commentAr },
          images: r.images || [],
        }))
      : [],
    branchStock: Array.isArray(p.branchStock)
      ? p.branchStock.map((bs: any) => ({
          branchId: bs.branchId,
          inStock: bs.inStock,
          quantity: bs.quantity,
        }))
      : [],
  };
}

export function mapApiHeroSlide(s: any): ApiHeroSlide {
  return {
    id: s.id,
    image: s.image,
    alt: { en: s.altEn, ar: s.altAr },
    href: s.href || "/shop",
    badge: { en: s.badgeEn || "", ar: s.badgeAr || "" },
    title: { en: s.titleEn, ar: s.titleAr },
    subtitle: { en: s.subtitleEn || "", ar: s.subtitleAr || "" },
    cta: { en: s.ctaEn || "Shop Now", ar: s.ctaAr || "تسوق الآن" },
  };
}
