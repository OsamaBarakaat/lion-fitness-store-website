"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  UtensilsCrossed,
  Dumbbell,
  MapPin,
  Truck,
  PhoneCall,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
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

export function HomeClient() {
  const {
    locale,
    dir,
    t,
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
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const handleHeroTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    didSwipe.current = false;
    setHeroPaused(true);
  };

  const handleHeroTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) {
      setHeroPaused(false);
      return;
    }
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY)) {
      didSwipe.current = true;
      const moveNext = dir === "rtl" ? deltaX > 0 : deltaX < 0;
      setActiveSlide((prev) =>
        moveNext
          ? (prev + 1) % HERO_SLIDES.length
          : (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
      );
    }
    touchStartX.current = null;
    touchStartY.current = null;
    setHeroPaused(false);
  };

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

  const marqueeSliders = apiSliders.filter(
    (s) => s.isVisible && s.position === "TOP_MARQUEE"
  );
  const activeMarqueeSliders =
    marqueeSliders.length > 0
      ? marqueeSliders
      : apiSliders.filter((s) => s.isVisible);

  const promoAds = [
    {
      id: "ad-1",
      href: "/shop?category=hot-deals",
      image: "/images/send.jpg",
      alt: locale === "ar" ? "عروض لايون فيتنس" : "Lion Fitness Deals",
    },
    {
      id: "ad-2",
      href: "/stores",
      image: "/images/address.webp",
      alt: locale === "ar" ? "فرع هالك جيم الشيخ زايد" : "Hulk Gym Sheikh Zayed Branch",
    },
    {
      id: "ad-3",
      href: "/shop?vertical=healthy_meals",
      image: "/images/hero-meals.jpg",
      alt: locale === "ar" ? "وجبات لايون الصحية" : "Lion Fit Kitchen Meals",
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-10 pb-20 md:pb-8 bg-[#070A07]">
      {/* 1. Lion Fitness Signature Dark Hero Carousel */}
      {STORE_INFO.showHeroCarousel && (
      <section className="mx-auto max-w-[1440px] px-3 pt-2 sm:px-6 sm:pt-4 lg:px-8">
        <div
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#1E2B1E] bg-[#0A0F0B] shadow-[0_20px_50px_rgba(0,0,0,0.85)] touch-pan-y select-none"
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
          onTouchStart={handleHeroTouchStart}
          onTouchEnd={handleHeroTouchEnd}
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
                onClick={(e) => {
                  if (didSwipe.current) {
                    e.preventDefault();
                    didSwipe.current = false;
                  }
                }}
                className="relative block h-[200px] w-full shrink-0 sm:h-[360px] lg:h-[440px]"
              >
                <img
                  src={s.image}
                  alt={s.alt[locale]}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#070A07]/85 via-[#0B2A14]/45 to-transparent rtl:bg-gradient-to-l" />
                <div className="absolute inset-0 flex max-w-xl flex-col justify-center px-5 sm:px-14">
                  <h2 className="text-base font-black uppercase leading-tight text-white sm:text-3xl lg:text-4xl">
                    {s.title[locale]}
                  </h2>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination Bullets — dead-center in both LTR & RTL */}
          <div className="absolute inset-x-0 bottom-3 sm:bottom-4 flex justify-center gap-1.5 sm:gap-2 pointer-events-none">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`pointer-events-auto h-2 sm:h-2.5 rounded-full transition-all ${
                  idx === activeSlide ? "w-5 sm:w-7 bg-[#D9FF00]" : "w-2 sm:w-2.5 bg-white/45"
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
        className="w-full overflow-hidden bg-[#D9FF00] flex items-center shadow-lg h-9 sm:h-14"
      >
        <div
          className="animate-lf-marquee flex items-center gap-6 sm:gap-10 whitespace-nowrap"
          style={{
            animationDuration: `${STORE_INFO.announcementSliderSpeed || 38}s`,
          }}
        >
          {Array.from({ length: 16 }).map((_, i) => {
            const mod = i % 4;
            const styleClass =
              mod === 1
                ? "text-[#0B7A2F]"
                : mod === 3
                ? "text-transparent [-webkit-text-stroke:1.4px_#070A07]"
                : "text-[#070A07]";
            const customLabel =
              activeMarqueeSliders.length > 0
                ? locale === "ar"
                  ? activeMarqueeSliders[i % activeMarqueeSliders.length].textAr
                  : activeMarqueeSliders[i % activeMarqueeSliders.length].textEn
                : mod % 2 === 0
                  ? "EAT. TRAIN. ROAR."
                  : "LION FITNESS STORE";
            return (
              <span
                key={i}
                className={`font-black uppercase tracking-[0.02em] leading-none select-none text-lg sm:text-3xl lg:text-4xl ${styleClass}`}
              >
                {customLabel}
              </span>
            );
          })}
        </div>
      </section>
      )}

      {/* 3. Three Equal-Size Compact Promo Ad Cards (mfsupps-style) */}
      {STORE_INFO.showPromoPosters && (
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {promoAds.map((ad) => (
            <Link
              key={ad.id}
              href={ad.href}
              className="group relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-xl sm:rounded-2xl border border-[#1E2B1E] bg-[#09120B] shadow-md"
            >
              <img
                src={ad.image}
                alt={ad.alt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>
          ))}
        </div>
      </section>
      )}

      {/* 4. Compact Categories Row (Smaller Card + Image like mfsupps.com) */}
      {STORE_INFO.showCategoriesCarousel && (
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <AutoScrollCarousel autoIntervalMs={2600} stepPx={160}>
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
              className="group flex w-[84px] sm:w-28 shrink-0 flex-col items-center rounded-xl border border-[#223422] bg-gradient-to-b from-[#162816] via-[#111911] to-[#0B0F0B] p-2 text-center"
            >
              <div className="mb-1.5 flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-lg bg-[#0B100B]/60 p-1">
                <img
                  src={cat.image}
                  alt={cat.name[locale]}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="line-clamp-2 min-h-[1.8rem] flex items-center justify-center text-[10px] sm:text-xs font-extrabold uppercase leading-tight tracking-tight text-white group-hover:text-[#D9FF00]">
                {cat.name[locale]}
              </span>
            </Link>
          ))}
        </AutoScrollCarousel>
      </section>
      )}

      {/* 5. Top Offers Auto-Scrolling Carousel */}
      {STORE_INFO.showTopOffers && (
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="mb-2.5 sm:mb-3 flex items-center justify-between">
          <h2 className="text-base sm:text-2xl font-black uppercase tracking-tight text-white">
            {t.topOffers}
          </h2>
          <Link
            href="/shop?category=hot-deals"
            className="text-xs font-extrabold text-[#D9FF00] underline underline-offset-4 transition hover:text-white"
          >
            {t.shopAllDeals}
          </Link>
        </div>

        <AutoScrollCarousel autoIntervalMs={3200} stepPx={260}>
          {topOffers.map((product) => (
            <div key={product.id} className="w-44 sm:w-64 shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </AutoScrollCarousel>
      </section>
      )}

      {/* 6. Lion Fit Kitchen & Lion Pro Gear Spotlights */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Link
            href="/shop?vertical=healthy_meals"
            className="group relative overflow-hidden rounded-3xl border border-[#1E2B1E] bg-[#0B100B] shadow-lg"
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
            className="group relative overflow-hidden rounded-3xl border border-[#1E2B1E] bg-[#0B100B] shadow-lg"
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

      {/* 9. Single Flagship Branch & Fast Delivery Section */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 sm:p-10 text-white shadow-2xl">
          <div className="pointer-events-none absolute -end-20 -top-20 h-64 w-64 rounded-full bg-[#D9FF00]/5 blur-3xl" />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo.jpg"
                  alt="Lion Fitness Store"
                  className="h-11 w-11 rounded-xl object-cover ring-2 ring-[#D9FF00]/80"
                />
                <span className="inline-block rounded-full border border-[#D9FF00]/30 bg-[#D9FF00]/10 px-4 py-1 text-xs font-black uppercase tracking-wider text-[#D9FF00]">
                  {STORE_INFO.slogan}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#1E2A1E] bg-[#0B100B] text-[#D9FF00]">
                  <MapPin className="h-4 w-4" />
                </div>
                <p className="text-base sm:text-xl font-extrabold leading-snug text-white">
                  {locale === "ar" ? STORE_INFO.locationNameAr : STORE_INFO.locationNameEn}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#1E2A1E] bg-[#0B100B] text-[#D9FF00]">
                  <Truck className="h-4 w-4" />
                </div>
                <p className="text-sm sm:text-base font-bold text-[#B8C4B8]">
                  {locale === "ar" ? "توصيل سريع - اتصل بنا:" : "Fast Delivery Call Us:"}{" "}
                  <a
                    href={`tel:${STORE_INFO.phoneRaw}`}
                    dir="ltr"
                    className="inline-block font-black text-[#D9FF00] hover:text-white tabular-nums"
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#243424] bg-[#0B100B] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:border-[#D9FF00] hover:text-[#D9FF00]"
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243424] bg-[#0B100B] text-[#25D366] transition hover:scale-110"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
                <a
                  href={STORE_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243424] bg-[#0B100B] text-[#1877F2] transition hover:scale-110"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243424] bg-[#0B100B] text-[#E1306C] transition hover:scale-110"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={STORE_INFO.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243424] bg-[#0B100B] text-white transition hover:scale-110"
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
