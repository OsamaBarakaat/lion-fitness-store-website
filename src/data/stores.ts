import { StoreBranch, ShippingZone } from "@/types/store";

export const STORE_INFO = {
  slogan: "Eat. Train. Roar.",
  locationName: "Hulk Gym: سنتر الجوهره، الحى العاشر, First Al Sheikh Zayed, Giza Governorate",
  phoneDisplay: "010 80 535726",
  phoneRaw: "01080535726",
  whatsappUrl: "https://wa.me/201080535726",
  instagramUrl: "https://www.instagram.com/lion.fitness.store/",
  facebookUrl: "https://facebook.com",
  tiktokUrl: "https://tiktok.com",
  mapsUrl:
    "https://maps.google.com/?q=Hulk+Gym+Al+Gohara+Center+District+10+Sheikh+Zayed+Giza",
};

export const STORE_BRANCHES: StoreBranch[] = [
  {
    id: "sheikh-zayed",
    slug: "sheikh-zayed",
    city: { en: "Sheikh Zayed, Giza", ar: "الشيخ زايد، الجيزة" },
    name: {
      en: "Lion Fitness Store — Hulk Gym (Flagship)",
      ar: "لايون فيتنس ستور — هالك جيم (الفرع الرئيسي)",
    },
    address: {
      en: "Hulk Gym: سنتر الجوهره، الحى العاشر, First Al Sheikh Zayed, Giza Governorate",
      ar: "Hulk Gym: سنتر الجوهره، الحى العاشر، الشيخ زايد الأولى، محافظة الجيزة",
    },
    phone: "010 80 535726",
    hours: { en: "Daily 10:00 AM – 12:00 AM", ar: "يومياً 10:00 ص – 12:00 م" },
    mapsUrl: STORE_INFO.mapsUrl,
    supportsPickup: true,
    supportsInstallments: true,
  },
];

export const SHIPPING_ZONES: ShippingZone[] = [
  {
    id: "pickup",
    name: { en: "Pick up from Hulk Gym Branch", ar: "استلام من فرع هالك جيم" },
    eta: { en: "Same Day", ar: "نفس اليوم" },
    fee: 0,
  },
  {
    id: "cairo-giza",
    name: { en: "Cairo & Giza (Sheikh Zayed / October)", ar: "القاهرة والجيزة (الشيخ زايد / أكتوبر)" },
    eta: { en: "Fast Delivery (24–48h)", ar: "توصيل سريع (24–48 ساعة)" },
    fee: 70,
  },
  {
    id: "delta-canal",
    name: { en: "Delta & Canal", ar: "الدلتا والقناة" },
    eta: { en: "2–5 Days", ar: "2–5 أيام" },
    fee: 80,
  },
  {
    id: "north-upper",
    name: { en: "North Upper Egypt", ar: "شمال الصعيد" },
    eta: { en: "3–5 Days", ar: "3–5 أيام" },
    fee: 90,
  },
  {
    id: "upper-red-sea",
    name: { en: "Upper Egypt & Red Sea", ar: "الصعيد والبحر الأحمر" },
    eta: { en: "3–5 Days", ar: "3–5 أيام" },
    fee: 110,
  },
];

export const FREE_SHIPPING_THRESHOLD = 4000;
