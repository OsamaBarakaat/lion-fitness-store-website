import { CATEGORIES, PRODUCTS } from "./catalog";
import { STORE_INFO } from "./stores";
import { Category, LocalizedText, Product } from "@/types/store";

export interface NavSubLink {
  label: LocalizedText;
  href: string;
  badge?: LocalizedText;
}

export interface NavMenuItem {
  id: string;
  label: LocalizedText;
  href: string;
  visibility: "all" | "lg" | "xl";
  summary: LocalizedText;
  subLinks: NavSubLink[];
  featuredProducts?: Product[];
}

/** Canonical sidebar categories shared across desktop closed rail, expanded desktop sidebar, and mobile drawer */
export const SIDEBAR_CATEGORIES: Category[] = CATEGORIES;

export function getCategoryHref(cat: Category): string {
  if (cat.vertical === "healthy_meals") return "/shop?vertical=healthy_meals";
  if (cat.vertical === "equipment") return "/shop?vertical=equipment";
  return `/shop?category=${cat.slug}`;
}

export function getCategoryFeaturedProducts(cat: Category): Product[] {
  if (cat.slug === "hot-deals") {
    return PRODUCTS.filter((p) => p.isHotDeal).slice(0, 4);
  }
  if (cat.slug === "bundles") {
    return PRODUCTS.filter((p) => p.isBundle).slice(0, 4);
  }
  if (cat.vertical === "healthy_meals") {
    return PRODUCTS.filter((p) => p.vertical === "healthy_meals").slice(0, 4);
  }
  if (cat.vertical === "equipment") {
    return PRODUCTS.filter((p) => p.vertical === "equipment").slice(0, 4);
  }
  const exact = PRODUCTS.filter((p) => p.categorySlug === cat.slug);
  if (exact.length > 0) return exact.slice(0, 4);
  return PRODUCTS.slice(0, 4);
}

/** Dynamic header nav menu configuration (ready for NestJS API hydration) */
export const NAV_ITEMS: NavMenuItem[] = [
  {
    id: "shop",
    label: { en: "Shop", ar: "المتجر" },
    href: "/shop",
    visibility: "all",
    summary: {
      en: "Browse all supplements, fresh fit meals, and pro gym equipment.",
      ar: "تصفح جميع المكملات الغذائية، الوجبات الصحية، والمعدات الرياضية.",
    },
    subLinks: [
      { label: { en: "All Products", ar: "كل المنتجات" }, href: "/shop" },
      {
        label: { en: "Green Friday Deals", ar: "عروض جرين فرايداي" },
        href: "/shop?category=hot-deals",
        badge: { en: "-40%", ar: "خصم 40%" },
      },
      { label: { en: "Power Bundles", ar: "الباقات المجمعة" }, href: "/shop?category=bundles" },
      { label: { en: "Protein & Whey", ar: "البروتين والواي" }, href: "/shop?category=protein" },
      { label: { en: "Creatine", ar: "الكرياتين" }, href: "/shop?category=creatine" },
    ],
    featuredProducts: PRODUCTS.filter((p) => p.isHotDeal).slice(0, 2),
  },
  {
    id: "healthy-meals",
    label: { en: "Healthy Meals", ar: "الوجبات الصحية" },
    href: "/shop?vertical=healthy_meals",
    visibility: "all",
    summary: {
      en: "Fresh macro-counted meals cooked daily with zero seed oils.",
      ar: "وجبات طازجة يومياً محسوبة السعرات والماكروز بدون زيوت مهدرجة.",
    },
    subLinks: [
      {
        label: { en: "High-Protein Chicken Bowls", ar: "وجبات صدور الدجاج" },
        href: "/shop?vertical=healthy_meals",
      },
      {
        label: { en: "Omega-3 Salmon Meals", ar: "وجبات السلمون والأوميجا 3" },
        href: "/product/lion-kitchen-teriyaki-salmon-sweet-potato",
      },
      {
        label: { en: "Lean Beef Sirloin Bowls", ar: "وجبات ستيك اللحم الصافي" },
        href: "/product/lion-kitchen-lean-beef-steak-basmati",
      },
    ],
    featuredProducts: PRODUCTS.filter((p) => p.vertical === "healthy_meals").slice(0, 2),
  },
  {
    id: "equipment",
    label: { en: "Equipment", ar: "المعدات الرياضية" },
    href: "/shop?vertical=equipment",
    visibility: "all",
    summary: {
      en: "Commercial & home gym dumbbells, FID benches, kettlebells, and gear.",
      ar: "دمبلز احترافية، بنشات تمارين، كيتل بيل وإكسسوارات الجيم.",
    },
    subLinks: [
      {
        label: { en: "Adjustable Dumbbells", ar: "دمبلز قابلة للتعديل" },
        href: "/product/lion-pro-gear-adjustable-dumbbell-24kg",
      },
      {
        label: { en: "FID Weight Benches", ar: "بنش تمارين متعدد الزوايا" },
        href: "/product/lion-pro-gear-heavy-duty-fid-bench",
      },
      {
        label: { en: "Competition Kettlebells", ar: "كيتل بيل حديد صب" },
        href: "/product/lion-pro-gear-competition-kettlebell-16kg",
      },
      {
        label: { en: "Shakers & Accessories", ar: "شيكر وإكسسوارات" },
        href: "/shop?category=accessories",
      },
    ],
    featuredProducts: PRODUCTS.filter((p) => p.vertical === "equipment").slice(0, 2),
  },
  {
    id: "stores",
    label: { en: "Branch", ar: "الفرع" },
    href: "/stores",
    visibility: "lg",
    summary: {
      en: STORE_INFO.locationName,
      ar: STORE_INFO.locationName,
    },
    subLinks: [
      {
        label: { en: "Hulk Gym • Sheikh Zayed", ar: "هالك جيم • الشيخ زايد" },
        href: "/stores",
      },
      {
        label: { en: "Free Same-Day Pickup", ar: "استلام مجاني في نفس اليوم" },
        href: "/stores",
      },
      {
        label: { en: "Open Google Maps", ar: "فتح خرائط جوجل" },
        href: STORE_INFO.mapsUrl,
      },
    ],
  },
  {
    id: "contacts",
    label: { en: "Contacts", ar: "تواصل معنا" },
    href: "/contacts",
    visibility: "lg",
    summary: {
      en: `Fast Delivery Call Us: ${STORE_INFO.phoneDisplay}`,
      ar: `التوصيل السريع - اتصل بنا: ${STORE_INFO.phoneDisplay}`,
    },
    subLinks: [
      {
        label: { en: `Call ${STORE_INFO.phoneDisplay}`, ar: `اتصل ${STORE_INFO.phoneDisplay}` },
        href: `tel:${STORE_INFO.phoneRaw}`,
      },
      { label: { en: "WhatsApp 24/7", ar: "واتساب 24/7" }, href: STORE_INFO.whatsappUrl },
      { label: { en: "Instagram @lion.fitness.store", ar: "إنستجرام @lion.fitness.store" }, href: STORE_INFO.instagramUrl },
      { label: { en: "Contact Form", ar: "نموذج التواصل" }, href: "/contacts" },
    ],
  },
  {
    id: "delivery",
    label: { en: "Delivery & Return", ar: "الشحن والاسترجاع" },
    href: "/delivery-return",
    visibility: "xl",
    summary: {
      en: "Free shipping over 4,000 EGP + 14-day hassle-free returns.",
      ar: "شحن مجاني فوق 4,000 ج.م مع استرجاع خلال 14 يوم.",
    },
    subLinks: [
      { label: { en: "Cairo & Giza (24–48h)", ar: "القاهرة والجيزة (24–48 ساعة)" }, href: "/delivery-return" },
      { label: { en: "All Governorates Rates", ar: "أسعار الشحن للمحافظات" }, href: "/delivery-return" },
      { label: { en: "14-Day Return Policy", ar: "سياسة الاسترجاع (14 يوم)" }, href: "/delivery-return" },
      { label: { en: "FAQs", ar: "الأسئلة الشائعة" }, href: "/faqs" },
    ],
  },
];
