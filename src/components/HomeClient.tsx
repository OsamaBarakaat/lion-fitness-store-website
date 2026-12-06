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
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { BRANDS, CATEGORIES, PRODUCTS } from "@/data/catalog";
import { STORE_INFO } from "@/data/stores";
import { ProductCard } from "./ProductCard";
import { AutoScrollCarousel } from "./AutoScrollCarousel";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./SocialIcons";

const HERO_SLIDES = [
  {
    id: "slide-1",
    image: "/images/mfs/hero-1.webp",
    alt: { en: "Green Friday Offers up to 40%", ar: "عروض جرين فرايداي حتى 40%" },
    href: "/shop?category=hot-deals",
  },
  {
    id: "slide-2",
    image: "/images/mfs/hero-2.webp",
    alt: { en: "Green Friday All Month Long", ar: "عروض جرين فرايداي طوال الشهر" },
    href: "/shop?category=hot-deals",
  },
  {
    id: "slide-3",
    image: "/images/mfs/hero-3.webp",
    alt: { en: "Fast 24-Hour Delivery Cairo & Giza", ar: "توصيل سريع خلال 24 ساعة" },
    href: "/delivery-return",
  },
  {
    id: "slide-4",
    image: "/images/hero-meals.jpg",
    alt: { en: "Lion Fit Kitchen High-Protein Healthy Meals", ar: "وجبات لايون الصحية عالية البروتين" },
    href: "/shop?vertical=healthy_meals",
    overlay: {
      badge: { en: "LION FIT KITCHEN • FRESH DAILY", ar: "مطبخ لايون • وجبات طازجة يومياً" },
      title: { en: "HIGH-PROTEIN HEALTHY MEALS", ar: "وجبات صحية محسوبة السعرات والماكروز" },
      cta: { en: "Explore Fit Meals", ar: "تصفح الوجبات الصحية" },
    },
  },
  {
    id: "slide-5",
    image: "/images/hero-equipment.jpg",
    alt: { en: "Pro Home Gym Equipment", ar: "معدات جيم منزلي احترافية" },
    href: "/shop?vertical=equipment",
    overlay: {
      badge: { en: "LION PRO GEAR • HOME & COMMERCIAL", ar: "لايون برو جير • معدات احترافية" },
      title: { en: "BUILD YOUR PRO HOME GYM", ar: "جهّز جيمك المنزلي بأعلى جودة" },
      cta: { en: "Shop Equipment", ar: "تسوق المعدات الرياضية" },
    },
  },
];

export function HomeClient() {
  const { locale, dir, t } = useStore();
  const [activeSlide, setActiveSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroPaused]);

  const homeCategories = CATEGORIES;
  const topOffers = PRODUCTS.filter((p) => p.isHotDeal);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);

  return (
    <div className="space-y-10 pb-6">
      {/* 1. Hero Banner Carousel with Smooth Horizontal Slide Transition */}
      <section className="mx-auto max-w-[1440px] px-3 pt-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-3xl bg-[#0B3D1C] shadow-lg"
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
                className="relative block h-[220px] w-full shrink-0 sm:h-[360px] lg:h-[440px]"
              >
                <img
                  src={s.image}
                  alt={s.alt[locale]}
                  className="h-full w-full object-cover"
                />
                {s.overlay && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0B3D1C]/95 via-[#0B3D1C]/65 to-transparent rtl:bg-gradient-to-l" />
                    <div className="absolute inset-0 flex max-w-2xl flex-col justify-center px-12 sm:px-14">
                      <span className="mb-3 inline-flex w-fit rounded-full bg-[#24D800] px-3.5 py-1 text-[11px] font-extrabold uppercase text-[#0B3D1C]">
                        {s.overlay.badge[locale]}
                      </span>
                      <h2 className="text-2xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
                        {s.overlay.title[locale]}
                      </h2>
                      <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#24D800] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-[#0B3D1C]">
                        {s.overlay.cta[locale]}
                      </span>
                    </div>
                  </>
                )}
              </Link>
            ))}
          </div>

          {/* Carousel Arrows (desktop/tablet) */}
          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
            }
            className="hidden sm:flex absolute start-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-[#0B7A2F]"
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
            className="hidden sm:flex absolute end-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-[#0B7A2F]"
            aria-label="Next slide"
          >
            {dir === "rtl" ? (
              <ChevronLeft className="h-5 w-5" />
            ) : (
              <ChevronRight className="h-5 w-5" />
            )}
          </button>

          {/* Pagination Bullets — always dead-center in both LTR & RTL */}
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 pointer-events-none">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`pointer-events-auto h-2.5 rounded-full transition-all ${
                  idx === activeSlide ? "w-7 bg-[#24D800]" : "w-2.5 bg-white/55"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Full-Width Bright Neon Green Marquee Ticker (exact 4-item alternating style from mfsupps.com) */}
      <section
        dir="ltr"
        className="w-full overflow-hidden bg-[#24D800] flex items-center shadow-sm"
        style={{ height: "clamp(44px, 5.8vw, 74px)" }}
      >
        <div className="animate-lf-marquee flex items-center gap-6 sm:gap-8 whitespace-nowrap">
          {Array.from({ length: 16 }).map((_, i) => {
            const mod = i % 4;
            const styleClass =
              mod === 1
                ? "text-[#05A52E]"
                : mod === 3
                ? "text-transparent [-webkit-text-stroke:1.6px_#ffffff]"
                : "text-white";
            return (
              <span
                key={i}
                className={`font-black uppercase tracking-[0.015em] leading-none select-none ${styleClass}`}
                style={{ fontSize: "clamp(26px, 3.9vw, 52px)" }}
              >
                {locale === "ar" ? (
                  "جرين فرايداي"
                ) : (
                  <>
                    GREEN FRIDA<span className="-ml-[0.06em]">Y</span>
                  </>
                )}
              </span>
            );
          })}
        </div>
      </section>

      {/* 3. Two Side-by-Side Lion Fitness Promo Posters (send.jpg & address.webp) */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href="/shop"
            className="group overflow-hidden rounded-3xl bg-[#09120B] shadow-md transition hover:shadow-xl"
          >
            <img
              src="/images/send.jpg"
              alt="Lion Fitness Store Supplements"
              className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          <Link
            href="/stores"
            className="group overflow-hidden rounded-3xl bg-[#09120B] shadow-md transition hover:shadow-xl"
          >
            <img
              src="/images/address.webp"
              alt="Lion Fitness Store - Hulk Gym Sheikh Zayed"
              className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>
        </div>
      </section>

      {/* 4. Auto-Scrolling Categories Carousel (floating cutout over green gradient like mfsupps.com) */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <AutoScrollCarousel autoIntervalMs={2600} stepPx={220}>
          {homeCategories.map((cat) => {
            const isJpg = cat.image.endsWith(".jpg") || cat.image.endsWith(".jpeg");
            return (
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
                <div className="flex w-full flex-col items-center rounded-2xl bg-gradient-to-b from-[#24D800] via-[#A9F694] to-[#F4FAF2] px-3 pb-3.5 pt-2 text-center transition-all duration-300 group-hover:shadow-md">
                  <img
                    src={cat.image}
                    alt={cat.name[locale]}
                    className={`-mt-7 mb-2 h-24 w-24 sm:h-28 sm:w-28 object-contain transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 ${
                      isJpg ? "mix-blend-multiply rounded-xl" : "drop-shadow-md"
                    }`}
                  />
                  <span className="line-clamp-2 min-h-[2.2rem] flex items-center justify-center text-xs sm:text-[13px] font-black uppercase tracking-tight text-[#0B7A2F]">
                    {cat.name[locale]}
                  </span>
                </div>
              </Link>
            );
          })}
        </AutoScrollCarousel>
      </section>

      {/* 5. Top Offers Auto-Scrolling Carousel */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#151515]">
            {t.topOffers}
          </h2>
          <Link
            href="/shop?category=hot-deals"
            className="text-xs font-extrabold text-[#0B3D1C] underline underline-offset-4 transition hover:text-[#0B7A2F]"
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

      {/* 6. Full-Width Mid-Page Y-HIDE Banner + Meals & Equipment Spotlights */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8 space-y-4">
        <Link
          href="/product/y-hide-protein-cookie-dough-1200g"
          className="block overflow-hidden rounded-3xl shadow-md transition hover:shadow-xl"
        >
          <img
            src="/images/mfs/hero-yhide.webp"
            alt="Y-HIDE Protein Cookie Dough"
            className="h-auto w-full object-cover"
          />
        </Link>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Link
            href="/shop?vertical=healthy_meals"
            className="group relative overflow-hidden rounded-3xl bg-[#0B3D1C] shadow-lg"
          >
            <img
              src="/images/hero-meals.jpg"
              alt="Lion Fit Kitchen"
              className="h-56 w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B3D1C]/95 via-[#0B3D1C]/70 to-transparent p-7 flex flex-col justify-center">
              <div className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#24D800] px-3 py-1 text-[11px] font-extrabold text-[#0B3D1C]">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                LION FIT KITCHEN
              </div>
              <h3 className="text-2xl font-black text-white">
                {locale === "ar"
                  ? "وجباتك الصحية جاهزة بالماكروز"
                  : "FRESH MACRO-COUNTED MEALS"}
              </h3>
              <p className="mt-1 max-w-sm text-xs text-white/85">
                {locale === "ar"
                  ? "44 جم إلى 62 جم بروتين في كل وجبة • بدون زيوت مهدرجة"
                  : "44g–62g protein per bowl • Zero seed oils • Delivered chilled daily"}
              </p>
            </div>
          </Link>

          <Link
            href="/shop?vertical=equipment"
            className="group relative overflow-hidden rounded-3xl bg-[#151515] shadow-lg"
          >
            <img
              src="/images/hero-equipment.jpg"
              alt="Lion Pro Gear"
              className="h-56 w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#151515]/95 via-[#0B3D1C]/65 to-transparent p-7 flex flex-col justify-center">
              <div className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#24D800] px-3 py-1 text-[11px] font-extrabold text-[#0B3D1C]">
                <Dumbbell className="h-3.5 w-3.5" />
                LION PRO GEAR
              </div>
              <h3 className="text-2xl font-black text-white">
                {locale === "ar"
                  ? "معدات جيم منزلي واحترافي"
                  : "PRO-GRADE FITNESS EQUIPMENT"}
              </h3>
              <p className="mt-1 max-w-sm text-xs text-white/85">
                {locale === "ar"
                  ? "دمبلز قابلة للتعديل، بنشات 350 كجم وكيتل بيل بضمان حتى 5 سنوات"
                  : "Adjustable dumbbells, 350kg FID benches & cast iron kettlebells"}
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* 7. New Arrivals & Bundles Auto-Scrolling Carousel */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#151515]">
            {t.newArrivals}
          </h2>
          <Link
            href="/shop"
            className="text-xs font-extrabold text-[#0B3D1C] underline underline-offset-4 transition hover:text-[#0B7A2F]"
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

      {/* 8. Shop by Brand (Clean bare transparent PNG logos without boxes + Lion Fitness logo) */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-xl sm:text-2xl font-extrabold tracking-tight text-[#151515]">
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
                        ? "h-14 w-14 rounded-2xl object-cover shadow-sm"
                        : "max-h-14 w-auto object-contain mix-blend-multiply"
                    }
                  />
                ) : (
                  <span
                    className="text-xs font-black tracking-wider uppercase"
                    style={{ color: brand.accentColor }}
                  >
                    {brand.logoText}
                  </span>
                )}
              </Link>
            );
          })}
        </AutoScrollCarousel>
      </section>

      {/* 9. Single Flagship Branch & Fast Delivery Section */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B3D1C] via-[#0B3D1C] to-[#0B7A2F] p-6 sm:p-10 text-white shadow-xl">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-block rounded-full bg-[#24D800] px-4 py-1 text-xs font-black uppercase tracking-wider text-[#0B3D1C]">
                {STORE_INFO.slogan}
              </span>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#24D800]" />
                <p className="text-base sm:text-xl font-extrabold leading-snug text-white">
                  {STORE_INFO.locationName}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 shrink-0 text-[#24D800]" />
                <p className="text-sm sm:text-base font-bold text-white/95">
                  Fast Delivery Call Us :{" "}
                  <a
                    href={`tel:${STORE_INFO.phoneRaw}`}
                    className="text-[#24D800] underline underline-offset-4 hover:text-white"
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#24D800] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#0B3D1C] shadow-md transition hover:bg-white"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>{STORE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:bg-white hover:text-[#0B3D1C]"
                >
                  <span>{t.directions}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Real Social Icons */}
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
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#151515] text-white shadow-md transition hover:scale-110"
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
