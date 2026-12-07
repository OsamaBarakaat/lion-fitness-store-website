"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  UtensilsCrossed,
  Dumbbell,
  MapPin,
  Truck,
  PhoneCall,
  Flame,
  Zap,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import { AutoScrollCarousel } from "./AutoScrollCarousel";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./SocialIcons";

const DEFAULT_HERO_SLIDES = [
  {
    id: "slide-1",
    image: "/images/hero-supplements.jpg",
    alt: { en: "Lion Fitness Store — Eat. Train. Roar.", ar: "متجر لايون فيتنس — كل احتياجات البطل" },
    href: "/shop?category=hot-deals",
    badge: { en: "EAT. TRAIN. ROAR. • UP TO 40% OFF", ar: "EAT. TRAIN. ROAR. • خصومات حتى 40%" },
    title: {
      en: "FUEL YOUR BEAST MODE",
      ar: "أقوى المكملات الأصلية في مصر",
    },
    subtitle: {
      en: "Certified global supplements, fresh high-protein meals, and pro gym equipment in Sheikh Zayed & nationwide.",
      ar: "مكملات غذائية معتمدة، وجبات صحية طازجة، ومعدات جيم احترافية من الشيخ زايد لجميع أنحاء مصر.",
    },
    cta: { en: "Shop Lion Deals", ar: "تسوق عروض لايون" },
  },
  {
    id: "slide-2",
    image: "/images/hero-meals.jpg",
    alt: { en: "Lion Fit Kitchen High-Protein Healthy Meals", ar: "وجبات لايون الصحية عالية البروتين" },
    href: "/shop?vertical=healthy_meals",
    badge: { en: "LION FIT KITCHEN • FRESH DAILY", ar: "مطبخ لايون • وجبات طازجة يومياً" },
    title: {
      en: "HIGH-PROTEIN HEALTHY MEALS",
      ar: "وجبات صحية محسوبة السعرات والماكروز",
    },
    subtitle: {
      en: "Chef-crafted Chicken, Salmon & Lean Beef bowls with 44g–62g protein and zero seed oils.",
      ar: "وجبات دجاج، سلمون ولحوم مشوية طازجة يومياً بنسبة بروتين تصل إلى 62 جم وبدون زيوت مهدرجة.",
    },
    cta: { en: "Explore Fit Meals", ar: "تصفح الوجبات الصحية" },
  },
  {
    id: "slide-3",
    image: "/images/hero-equipment.jpg",
    alt: { en: "Pro Home Gym Equipment", ar: "معدات جيم منزلي احترافية" },
    href: "/shop?vertical=equipment",
    badge: { en: "LION PRO GEAR • HOME & COMMERCIAL", ar: "لايون برو جير • معدات احترافية" },
    title: {
      en: "BUILD YOUR PRO HOME GYM",
      ar: "جهّز جيمك المنزلي بأعلى جودة",
    },
    subtitle: {
      en: "Quick-select adjustable dumbbells, 350kg FID benches, and cast iron kettlebells with up to 5-year warranty.",
      ar: "دمبلز قابلة للتعديل، بنشات 350 كجم وكيتل بيل بضمان حتى 5 سنوات.",
    },
    cta: { en: "Shop Equipment", ar: "تسوق المعدات الرياضية" },
  },
  {
    id: "slide-4",
    image: "/images/hero-supplements.jpg",
    alt: { en: "Hulk Gym Sheikh Zayed Flagship & Fast Delivery", ar: "فرع هالك جيم الشيخ زايد والتوصيل السريع" },
    href: "/stores",
    badge: { en: "HULK GYM • SHEIKH ZAYED", ar: "هالك جيم • الشيخ زايد" },
    title: {
      en: "FAST DELIVERY & BRANCH PICKUP",
      ar: "توصيل سريع واستلام فوري من الفرع",
    },
    subtitle: {
      en: "Visit us inside Hulk Gym, Al Jawhara Center, 10th District, Sheikh Zayed — or call 010 80 535726.",
      ar: "زورنا داخل Hulk Gym بسنتر الجوهره، الحي العاشر، الشيخ زايد — أو اتصل على 010 80 535726.",
    },
    cta: { en: "Visit Flagship Store", ar: "اعرف عنوان الفرع" },
  },
];

interface GoalStack {
  id: string;
  label: { en: string; ar: string };
  headline: { en: string; ar: string };
  macrosNote: { en: string; ar: string };
  productSlugs: string[];
}

const GOAL_STACKS: GoalStack[] = [
  {
    id: "lean-muscle",
    label: { en: "Lean Muscle", ar: "عضل صافي" },
    headline: {
      en: "Isolate + Creatine + High-Protein Chicken Bowl",
      ar: "أيزوليت بروتين + كرياتين + وجبة دجاج وكينوا",
    },
    macrosNote: {
      en: "74g+ combined clean protein • 5g Micronized Creatine • Zero bloat",
      ar: "أكثر من 74 جم بروتين صافي + 5 جم كرياتين ميكرونايزد",
    },
    productSlugs: [
      "optimum-nutrition-gold-standard-whey-5lb",
      "red-rex-creatine-monohydrate-300g",
      "lion-kitchen-grilled-chicken-quinoa-bowl",
    ],
  },
  {
    id: "fat-loss",
    label: { en: "Fat Loss & Cut", ar: "تنشيف وحرق دهون" },
    headline: {
      en: "Lipo-6 Thermogenic + Amino Fuel + Lean Cut Salmon",
      ar: "حارق دهون ليبو 6 + أحماض أمينية + وجبة سلمون",
    },
    macrosNote: {
      en: "Metabolic support + 42g Omega-3 rich protein • 510 kcal meal",
      ar: "رفع معدل الحرق + 42 جم بروتين غني بالأوميجا 3",
    },
    productSlugs: [
      "nutrex-lipo-6-black-ultra-concentrate-60-caps",
      "applied-nutrition-amino-fuel-390g",
      "lion-kitchen-teriyaki-salmon-sweet-potato",
    ],
  },
  {
    id: "mass-power",
    label: { en: "Mass & Power", ar: "ضخامة وقوة" },
    headline: {
      en: "Blood & Guts Pre + NitroTech + Lean Beef Sirloin",
      ar: "بري ورك أوت + نيتروتك واي + وجبة ستيك لحم صافي",
    },
    macrosNote: {
      en: "Explosive 350mg caffeine pump + 82g+ combined protein",
      ar: "طاقة انفجارية قبل التمرين + أكثر من 82 جم بروتين",
    },
    productSlugs: [
      "dy-nutrition-blood-and-guts",
      "muscletech-nitrotech-whey-protein-181kg",
      "lion-kitchen-lean-beef-steak-basmati",
    ],
  },
  {
    id: "home-gym",
    label: { en: "Home Gym Setup", ar: "تجهيز جيم منزلي" },
    headline: {
      en: "24kg Quick-Select Dumbbell + FID Bench + Kettlebell",
      ar: "دمبل قابل للتعديل 24 كجم + بنش تمارين + كيتل بيل",
    },
    macrosNote: {
      en: "Replaces 15 weight pairs • 350kg bench rating • Up to 5-yr warranty",
      ar: "يغني عن 15 زوج أوزان • تحمل 350 كجم • ضمان حتى 5 سنوات",
    },
    productSlugs: [
      "lion-pro-gear-adjustable-dumbbell-24kg",
      "lion-pro-gear-heavy-duty-fid-bench",
      "lion-pro-gear-competition-kettlebell-16kg",
    ],
  },
];

export function HomeClient() {
  const {
    locale,
    dir,
    t,
    addToCart,
    products: PRODUCTS,
    categories: CATEGORIES,
    brands: BRANDS,
    heroSlides: apiHeroSlides,
    sliders: apiSliders,
    siteSettings: STORE_INFO,
  } = useStore();
  const HERO_SLIDES = apiHeroSlides.length > 0 ? apiHeroSlides : DEFAULT_HERO_SLIDES;
  const [activeSlide, setActiveSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [activeGoalId, setActiveGoalId] = useState<string>("lean-muscle");

  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroPaused, HERO_SLIDES.length]);

  const homeCategories = CATEGORIES;
  const topOffers = PRODUCTS.filter((p) => p.isHotDeal);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);

  const activeGoal = GOAL_STACKS.find((g) => g.id === activeGoalId) ?? GOAL_STACKS[0];
  const stackProducts = activeGoal.productSlugs
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const getStackItemPrice = (prod: (typeof PRODUCTS)[number]) => {
    const v = prod.variants.find((vr) => vr.stock > 0) ?? prod.variants[0];
    return v?.salePrice ?? v?.price ?? prod.salePrice ?? prod.price;
  };

  const stackTotal = stackProducts.reduce(
    (sum, item) => sum + getStackItemPrice(item),
    0
  );

  const handleAddFullStack = () => {
    stackProducts.forEach((prod) => {
      const v = prod.variants.find((vr) => vr.stock > 0) ?? prod.variants[0];
      addToCart({
        productId: prod.id,
        variantId: v?.id,
        slug: prod.slug,
        name: prod.name,
        variantLabel: v?.label,
        image: prod.images[0],
        unitPrice: v?.salePrice ?? v?.price ?? prod.salePrice ?? prod.price,
        originalPrice: v?.price ?? prod.price,
        quantity: 1,
        vertical: prod.vertical,
      });
    });
  };

  return (
    <div className="space-y-12 pb-8 bg-[#070A07]">
      {/* 1. Lion Fitness Signature Dark Hero Carousel */}
      {STORE_INFO.showHeroCarousel && (
      <section className="mx-auto max-w-[1440px] px-3 pt-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-3xl border border-[#1E2B1E] bg-[#0A0F0B] shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{
              transform: `translateX(${
                dir === "rtl" ? activeSlide * 100 : -activeSlide * 100
              }%)`,
            }}
          >
            {HERO_SLIDES.map((s) => (
              <Link
                key={s.id}
                href={s.href}
                className="relative block h-[270px] w-full shrink-0 sm:h-[380px] lg:h-[450px]"
              >
                <img
                  src={s.image}
                  alt={s.alt[locale]}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#070A07]/95 via-[#0B2A14]/70 to-transparent rtl:bg-gradient-to-l" />
                <div className="absolute inset-0 flex max-w-2xl flex-col justify-center px-6 sm:px-14">
                  <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#D9FF00] px-3.5 py-1 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[#070A07] shadow-md">
                    <img
                      src="/images/logo.jpg"
                      alt=""
                      className="h-4 w-4 rounded-full object-cover"
                    />
                    {s.badge[locale]}
                  </span>
                  <h2 className="text-2xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
                    {s.title[locale]}
                  </h2>
                  <p className="mt-2.5 max-w-lg text-xs leading-relaxed text-white/85 sm:text-sm">
                    {s.subtitle[locale]}
                  </p>
                  <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#D9FF00] px-6 py-2.5 text-xs sm:text-sm font-black text-[#070A07] shadow-lg transition hover:bg-white">
                    <span>{s.cta[locale]}</span>
                    {dir === "rtl" ? (
                      <ChevronLeft className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Desktop/Tablet Carousel Arrows */}
          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
            className="hidden sm:flex absolute start-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm transition hover:border-[#D9FF00] hover:bg-[#D9FF00] hover:text-[#070A07]"
            aria-label="Previous slide"
          >
            {dir === "rtl" ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            className="hidden sm:flex absolute end-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm transition hover:border-[#D9FF00] hover:bg-[#D9FF00] hover:text-[#070A07]"
            aria-label="Next slide"
          >
            {dir === "rtl" ? (
              <ChevronLeft className="h-5 w-5" />
            ) : (
              <ChevronRight className="h-5 w-5" />
            )}
          </button>

          {/* Pagination Bullets — dead-center in both LTR & RTL */}
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 pointer-events-none">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`pointer-events-auto h-2.5 rounded-full transition-all ${
                  idx === activeSlide ? "w-7 bg-[#D9FF00]" : "w-2.5 bg-white/45"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 2. Signature Lion Volt Marquee Strip (Controlled by Control Panel) */}
      {STORE_INFO.showAnnouncementSlider && (
      <section
        dir="ltr"
        className="w-full overflow-hidden bg-[#D9FF00] flex items-center shadow-lg"
        style={{ height: "clamp(44px, 5.8vw, 72px)" }}
      >
        <div className="animate-lf-marquee flex items-center gap-7 sm:gap-10 whitespace-nowrap">
          {Array.from({ length: 16 }).map((_, i) => {
            const mod = i % 4;
            const styleClass =
              mod === 1
                ? "text-[#0B7A2F]"
                : mod === 3
                ? "text-transparent [-webkit-text-stroke:1.7px_#070A07]"
                : "text-[#070A07]";
            const customLabel =
              apiSliders.length > 0
                ? locale === "ar"
                  ? apiSliders[i % apiSliders.length].textAr
                  : apiSliders[i % apiSliders.length].textEn
                : mod % 2 === 0
                  ? "EAT. TRAIN. ROAR."
                  : "LION FITNESS STORE";
            return (
              <span
                key={i}
                className={`font-black uppercase tracking-[0.02em] leading-none select-none ${styleClass}`}
                style={{ fontSize: "clamp(24px, 3.6vw, 48px)" }}
              >
                {customLabel}
              </span>
            );
          })}
        </div>
      </section>
      )}

      {/* 3. Two Side-by-Side Lion Instagram Posters (blend seamlessly into pitch-black #070A07) */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href="/shop"
            className="group overflow-hidden rounded-3xl border border-[#1E2B1E] bg-[#09120B] shadow-xl transition hover:border-[#D9FF00]/60"
          >
            <img
              src="/images/send.jpg"
              alt="Lion Fitness Store Supplements"
              className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          <Link
            href="/stores"
            className="group overflow-hidden rounded-3xl border border-[#1E2B1E] bg-[#09120B] shadow-xl transition hover:border-[#D9FF00]/60"
          >
            <img
              src="/images/address.webp"
              alt="Lion Fitness Store - Hulk Gym Sheikh Zayed"
              className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>
        </div>
      </section>

      {/* 4. Auto-Scrolling Categories Carousel (Floating Cutouts over Dark Obsidian-Emerald Glow Cards) */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <AutoScrollCarousel autoIntervalMs={2600} stepPx={220}>
          {homeCategories.map((cat) => (
            <Link
              key={cat.id}
              href={
                cat.vertical === "healthy_meals"
                  ? "/shop?vertical=healthy_meals"
                  : cat.vertical === "equipment"
                  ? "/shop?vertical=equipment"
                  : `/shop?category=${cat.slug}`
              }
              className="group relative flex w-36 sm:w-44 shrink-0 flex-col items-center pt-5"
            >
              <div className="flex w-full flex-col items-center rounded-2xl border border-[#223422] bg-gradient-to-b from-[#1A381A] via-[#121B12] to-[#0B0F0B] px-3 pb-3.5 pt-2 text-center transition-all duration-300 group-hover:border-[#D9FF00] group-hover:shadow-[0_10px_24px_-8px_rgba(217,255,0,0.28)]">
                <img
                  src={cat.image}
                  alt={cat.name[locale]}
                  className="-mt-7 mb-2 h-24 w-24 sm:h-28 sm:w-28 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-105"
                />
                <span className="line-clamp-2 min-h-[2.2rem] flex items-center justify-center text-xs sm:text-[13px] font-black uppercase tracking-tight text-white group-hover:text-[#D9FF00]">
                  {cat.name[locale]}
                </span>
              </div>
            </Link>
          ))}
        </AutoScrollCarousel>
      </section>

      {/* 5. Top Offers Auto-Scrolling Carousel */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
            {t.topOffers}
          </h2>
          <Link
            href="/shop?category=hot-deals"
            className="text-xs font-extrabold text-[#D9FF00] underline underline-offset-4 transition hover:text-white"
          >
            {t.shopAllDeals}
          </Link>
        </div>

        <AutoScrollCarousel autoIntervalMs={3200} stepPx={320}>
          {topOffers.map((product) => (
            <div key={product.id} className="w-60 sm:w-72 shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </AutoScrollCarousel>
      </section>

      {/* 6. SIGNATURE LION FITNESS SECTION: Instagram-inspired "إيه هدفك؟ BULK | CUT | STRENGTH" Stack Finder */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#243824] bg-[#0B100B] p-6 sm:p-10 text-white shadow-2xl">
          {/* Subtle vertical green gym LED glow lines like Lion Fitness Instagram */}
          <div className="pointer-events-none absolute -top-10 end-16 h-full w-1 bg-gradient-to-b from-[#24D800]/50 via-[#D9FF00]/20 to-transparent blur-[2px]" />
          <div className="pointer-events-none absolute -top-10 end-24 h-full w-0.5 bg-gradient-to-b from-[#24D800]/30 to-transparent blur-[1px]" />

          {/* Header + Goal Tabs */}
          <div className="relative flex flex-col justify-between gap-6 border-b border-[#1E2B1E] pb-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D9FF00] px-3.5 py-1 text-[11px] font-black uppercase tracking-wider text-[#070A07]">
                <Flame className="h-3.5 w-3.5" />
                {locale === "ar" ? "إيه هدفك؟ • منظومة لايون" : "WHAT'S YOUR GOAL? • THE LION ECOSYSTEM"}
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-black uppercase tracking-tight">
                {locale === "ar"
                  ? "تضخيم؟ تنشيف؟ قوة؟ إحنا نكملها معاك"
                  : "TRAIN BY GOAL — BUILD YOUR LION STACK"}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#94A394]">
                {locale === "ar"
                  ? "مكملات أصلية + وجبات محسوبة السعرات + معدات احترافية متناسقة لهدفك"
                  : "Supplements + Macro-Counted Meals + Pro Equipment combined for faster results."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {GOAL_STACKS.map((goal) => {
                const active = goal.id === activeGoalId;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setActiveGoalId(goal.id)}
                    className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
                      active
                        ? "bg-[#D9FF00] text-[#070A07] shadow-md"
                        : "border border-[#263626] bg-[#121812] text-white/85 hover:border-[#D9FF00] hover:text-[#D9FF00]"
                    }`}
                  >
                    {goal.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Goal Stack Preview */}
          <div className="relative mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D9FF00]">
                <Zap className="h-4 w-4" />
                <span>{activeGoal.macrosNote[locale]}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-black leading-snug text-white">
                {activeGoal.headline[locale]}
              </h3>
              <div className="rounded-2xl border border-[#223222] bg-[#111611] p-4">
                <p className="text-xs text-[#94A394]">
                  {locale === "ar" ? "إجمالي الباقة المختارة:" : "Complete 3-Item Stack Total:"}
                </p>
                <p className="mt-1 text-2xl font-black text-[#D9FF00]">
                  {formatEGP(stackTotal, locale)}
                </p>
                <button
                  type="button"
                  onClick={handleAddFullStack}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#D9FF00] py-2.5 text-xs font-black text-[#070A07] transition hover:bg-white"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>
                    {locale === "ar" ? "أضف التجميعة كاملة للسلة" : "Add Full Stack to Cart"}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-[#94A394]">
                <ShieldCheck className="h-4 w-4 text-[#D9FF00]" />
                <span>
                  {locale === "ar"
                    ? "توصيل سريع للقاهرة والجيزة خلال 24 ساعة"
                    : "24h Express Delivery • 100% Authentic"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-8">
              {stackProducts.map((prod) => (
                <Link
                  key={prod.id}
                  href={`/product/${prod.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#1E2A1E] bg-[#111611] p-4 transition hover:-translate-y-1 hover:border-[#D9FF00] hover:bg-[#151D15]"
                >
                  <div>
                    <div className="mb-3 aspect-square overflow-hidden rounded-xl bg-[radial-gradient(circle_at_center,_#1D2C1D_0%,_#0B100B_80%)] p-2.5">
                      <img
                        src={prod.images[0]}
                        alt={prod.name[locale]}
                        className="h-full w-full object-contain drop-shadow-lg transition-transform group-hover:scale-105"
                      />
                    </div>
                    <span className="inline-block rounded-full bg-[#D9FF00]/15 px-2.5 py-0.5 text-[10px] font-extrabold text-[#D9FF00]">
                      {prod.categoryName[locale]}
                    </span>
                    <p className="mt-1.5 line-clamp-2 text-xs font-bold text-white group-hover:text-[#D9FF00]">
                      {prod.name[locale]}
                    </p>
                  </div>
                  <p className="mt-3 text-sm font-black text-[#D9FF00]">
                    {formatEGP(getStackItemPrice(prod), locale)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Lion Fit Kitchen & Lion Pro Gear Spotlights */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Link
            href="/shop?vertical=healthy_meals"
            className="group relative overflow-hidden rounded-3xl border border-[#1E2B1E] bg-[#0B100B] shadow-lg hover:border-[#D9FF00]/50"
          >
            <img
              src="/images/hero-meals.jpg"
              alt="Lion Fit Kitchen"
              className="h-56 w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070A07]/95 via-[#0B2A14]/70 to-transparent p-7 flex flex-col justify-center">
              <div className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#D9FF00] px-3 py-1 text-[11px] font-black text-[#070A07]">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                LION FIT KITCHEN
              </div>
              <h3 className="text-2xl font-black text-white">
                {locale === "ar"
                  ? "وجباتك الصحية جاهزة بالماكروز"
                  : "FRESH MACRO-COUNTED MEALS"}
              </h3>
              <p className="mt-1 max-w-sm text-xs text-white/80">
                {locale === "ar"
                  ? "44 جم إلى 62 جم بروتين في كل وجبة • بدون زيوت مهدرجة"
                  : "44g–62g protein per bowl • Zero seed oils • Delivered chilled daily"}
              </p>
            </div>
          </Link>

          <Link
            href="/shop?vertical=equipment"
            className="group relative overflow-hidden rounded-3xl border border-[#1E2B1E] bg-[#0B100B] shadow-lg hover:border-[#D9FF00]/50"
          >
            <img
              src="/images/hero-equipment.jpg"
              alt="Lion Pro Gear"
              className="h-56 w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070A07]/95 via-[#0B2A14]/65 to-transparent p-7 flex flex-col justify-center">
              <div className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#D9FF00] px-3 py-1 text-[11px] font-black text-[#070A07]">
                <Dumbbell className="h-3.5 w-3.5" />
                LION PRO GEAR
              </div>
              <h3 className="text-2xl font-black text-white">
                {locale === "ar"
                  ? "معدات جيم منزلي واحترافي"
                  : "PRO-GRADE FITNESS EQUIPMENT"}
              </h3>
              <p className="mt-1 max-w-sm text-xs text-white/80">
                {locale === "ar"
                  ? "دمبلز قابلة للتعديل، بنشات 350 كجم وكيتل بيل بضمان حتى 5 سنوات"
                  : "Adjustable dumbbells, 350kg FID benches & cast iron kettlebells"}
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* 8. New Arrivals & Bundles Auto-Scrolling Carousel */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
            {t.newArrivals}
          </h2>
          <Link
            href="/shop"
            className="text-xs font-extrabold text-[#D9FF00] underline underline-offset-4 transition hover:text-white"
          >
            {t.allProducts}
          </Link>
        </div>

        <AutoScrollCarousel autoIntervalMs={3600} stepPx={320}>
          {newArrivals.map((product) => (
            <div key={product.id} className="w-60 sm:w-72 shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </AutoScrollCarousel>
      </section>

      {/* 9. Shop by Brand (Bare floating PNG logos — zero cards or boxes) */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <h2 className="mb-4 text-xl sm:text-2xl font-black tracking-tight text-white">
          {t.shopByBrand}
        </h2>
        <AutoScrollCarousel autoIntervalMs={2400} stepPx={220} showProgress={false}>
          {BRANDS.map((brand) => {
            const isLion = brand.id === "lion-fitness";
            return (
              <Link
                key={brand.id}
                href={`/shop?brand=${brand.slug}`}
                title={brand.name}
                className="flex h-20 w-36 shrink-0 items-center justify-center px-3 transition-transform duration-200 hover:scale-110"
              >
                {brand.logoImage ? (
                  <img
                    src={brand.logoImage}
                    alt={brand.name}
                    className={
                      isLion
                        ? "h-14 w-14 rounded-2xl object-cover shadow-md"
                        : "max-h-12 w-auto object-contain"
                    }
                  />
                ) : (
                  <span className="text-xs font-black tracking-wider uppercase text-white">
                    {brand.logoText}
                  </span>
                )}
              </Link>
            );
          })}
        </AutoScrollCarousel>
      </section>

      {/* 10. Single Flagship Branch & Fast Delivery Section */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#243824] bg-gradient-to-br from-[#0B100B] via-[#0F2413] to-[#0B3D1C] p-6 sm:p-10 text-white shadow-2xl">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo.jpg"
                  alt="Lion Fitness Store"
                  className="h-11 w-11 rounded-xl object-cover ring-2 ring-[#D9FF00]"
                />
                <span className="inline-block rounded-full bg-[#D9FF00] px-4 py-1 text-xs font-black uppercase tracking-wider text-[#070A07]">
                  {STORE_INFO.slogan}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#D9FF00]" />
                <p className="text-base sm:text-xl font-extrabold leading-snug text-white">
                  {locale === "ar" ? STORE_INFO.locationNameAr : STORE_INFO.locationNameEn}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 shrink-0 text-[#D9FF00]" />
                <p className="text-sm sm:text-base font-bold text-white/95">
                  Fast Delivery Call Us :{" "}
                  <a
                    href={`tel:${STORE_INFO.phoneRaw}`}
                    dir="ltr"
                    className="inline-block text-[#D9FF00] underline underline-offset-4 hover:text-white tabular-nums"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:items-end">
              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${STORE_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D9FF00] px-5 py-2.5 text-xs sm:text-sm font-black text-[#070A07] shadow-md transition hover:bg-white"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span dir="ltr" className="tabular-nums">
                    {STORE_INFO.phoneDisplay}
                  </span>
                </a>
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:border-[#D9FF00] hover:text-[#D9FF00]"
                >
                  <span>{t.directions}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={STORE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition hover:scale-110"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
                <a
                  href={STORE_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-md transition hover:scale-110"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-md transition hover:scale-110"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={STORE_INFO.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243424] bg-[#141A14] text-white shadow-md transition hover:scale-110"
                >
                  <TikTokIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
