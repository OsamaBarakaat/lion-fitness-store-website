"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Truck,
  ShieldCheck,
  Headphones,
  RotateCcw,
  Menu,
  Search,
  ShoppingBag,
  ShoppingCart,
  Wallet,
  Banknote,
  ChevronDown,
  PhoneCall,
} from "lucide-react";
import { LionLogo } from "./Logo";
import { useStore } from "@/context/StoreContext";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./SocialIcons";

export function Footer() {
  const { locale, t, cartCount, openCart, setMobileMenuOpen, siteSettings: STORE_INFO } = useStore();
  const [openAccordion, setOpenAccordion] = useState<"categories" | "links" | null>(null);

  const toggleAccordion = (section: "categories" | "links") => {
    setOpenAccordion((prev) => (prev === section ? null : section));
  };

  return (
    <>
      <footer className="mt-10 sm:mt-16 pb-20 md:pb-0 lg:ps-14">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          {/* Top 4-column Trust/Value Strip (Lion Fitness Obsidian & Volt Identity) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 rounded-t-3xl border-x border-t border-[#1E2A1E] bg-[#111611] px-3.5 py-4 sm:px-6 sm:py-6 text-white md:grid-cols-4">
            <div className="flex items-start sm:items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-[#D9FF00]/25 bg-[#D9FF00]/10 text-[#D9FF00]">
                <Truck className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-extrabold leading-tight text-white">
                  {t.trustFastShipping}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs leading-snug text-[#94A394]">
                  {t.trustFastShippingSub}
                </p>
              </div>
            </div>
            <div className="flex items-start sm:items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-[#D9FF00]/25 bg-[#D9FF00]/10 text-[#D9FF00]">
                <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-extrabold leading-tight text-white">
                  {t.trustOnlinePayment}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs leading-snug text-[#94A394]">
                  {t.trustOnlinePaymentSub}
                </p>
              </div>
            </div>
            <div className="flex items-start sm:items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-[#D9FF00]/25 bg-[#D9FF00]/10 text-[#D9FF00]">
                <Headphones className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-extrabold leading-tight text-white">
                  {t.trustSupport}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs leading-snug text-[#94A394]">
                  {t.trustSupportSub}
                </p>
              </div>
            </div>
            <div className="flex items-start sm:items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-[#D9FF00]/25 bg-[#D9FF00]/10 text-[#D9FF00]">
                <RotateCcw className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-extrabold leading-tight text-white">
                  {t.trustReturns}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs leading-snug text-[#94A394]">
                  {t.trustReturnsSub}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main 4-Column Obsidian Footer */}
        <div className="relative overflow-hidden border-t border-[#1E2A1E] bg-[#0B0F0B] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "url('/images/lion-pattern.svg')",
              backgroundRepeat: "repeat",
              backgroundSize: "140px 140px",
            }}
          />
          <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:gap-10 md:grid-cols-2 lg:grid-cols-4">
              {/* Col 1: Brand & Social Icons */}
              <div className="flex flex-col items-center text-center md:items-start md:text-start space-y-4">
                <LionLogo hideIconOnMobile />
                <p className="max-w-xs text-xs leading-relaxed text-[#94A394]">
                  {t.brandTagline}
                </p>
                <div className="flex items-center gap-2.5 pt-1">
                  <a
                    href={STORE_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#243424] bg-[#111611] text-[#1877F2] transition hover:border-[#D9FF00] hover:scale-105"
                  >
                    <FacebookIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={STORE_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#243424] bg-[#111611] text-[#E1306C] transition hover:border-[#D9FF00] hover:scale-105"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={STORE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#243424] bg-[#111611] text-[#25D366] transition hover:border-[#D9FF00] hover:scale-105"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={STORE_INFO.tiktokUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="TikTok"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#243424] bg-[#111611] text-white transition hover:border-[#D9FF00] hover:scale-105"
                  >
                    <TikTokIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Col 2: Important Categories (Accordion on Mobile, Open on Desktop) */}
              <div className="border-y border-[#1E2A1E] md:border-none">
                <button
                  type="button"
                  onClick={() => toggleAccordion("categories")}
                  aria-expanded={openAccordion === "categories"}
                  className="flex w-full items-center justify-between py-3.5 text-start md:hidden"
                >
                  <span className="text-xs font-extrabold uppercase tracking-wider text-white">
                    {t.importantCategories}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#D9FF00] transition-transform duration-200 ${
                      openAccordion === "categories" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <h3 className="hidden md:block mb-4 text-sm font-extrabold uppercase tracking-wider text-white">
                  {t.importantCategories}
                </h3>
                <ul
                  className={`space-y-2.5 text-xs text-[#94A394] pb-4 md:pb-0 ${
                    openAccordion === "categories" ? "block" : "hidden md:block"
                  }`}
                >
                  <li>
                    <Link href="/shop?category=protein" className="hover:text-[#D9FF00]">
                      {locale === "ar" ? "البروتين" : "Protein"}
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?category=creatine" className="hover:text-[#D9FF00]">
                      {locale === "ar" ? "الكرياتين" : "Creatine"}
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?category=pre-workout" className="hover:text-[#D9FF00]">
                      {locale === "ar" ? "بري ورك أوت" : "Pre-Workout"}
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?vertical=healthy_meals" className="hover:text-[#D9FF00]">
                      {locale === "ar" ? "الوجبات الصحية اليومية" : "Healthy Fit Meals"}
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?vertical=equipment" className="hover:text-[#D9FF00]">
                      {locale === "ar" ? "المعدات الرياضية" : "Sports Equipment"}
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?category=bundles" className="hover:text-[#D9FF00]">
                      {locale === "ar" ? "الباقات المجمعة" : "Power Bundles"}
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 3: Useful Links (Accordion on Mobile, Open on Desktop) */}
              <div className="border-b border-[#1E2A1E] md:border-none -mt-6 md:mt-0">
                <button
                  type="button"
                  onClick={() => toggleAccordion("links")}
                  aria-expanded={openAccordion === "links"}
                  className="flex w-full items-center justify-between py-3.5 text-start md:hidden"
                >
                  <span className="text-xs font-extrabold uppercase tracking-wider text-white">
                    {t.usefulLinks}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#D9FF00] transition-transform duration-200 ${
                      openAccordion === "links" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <h3 className="hidden md:block mb-4 text-sm font-extrabold uppercase tracking-wider text-white">
                  {t.usefulLinks}
                </h3>
                <ul
                  className={`space-y-2.5 text-xs text-[#94A394] pb-4 md:pb-0 ${
                    openAccordion === "links" ? "block" : "hidden md:block"
                  }`}
                >
                  <li>
                    <Link href="/about" className="hover:text-[#D9FF00]">
                      {t.aboutUs}
                    </Link>
                  </li>
                  <li>
                    <Link href="/stores" className="hover:text-[#D9FF00]">
                      {t.navStores}
                    </Link>
                  </li>
                  <li>
                    <Link href="/delivery-return" className="hover:text-[#D9FF00]">
                      {t.navDelivery}
                    </Link>
                  </li>
                  <li>
                    <Link href="/contacts" className="hover:text-[#D9FF00]">
                      {t.navContacts}
                    </Link>
                  </li>
                  <li>
                    <Link href="/faqs" className="hover:text-[#D9FF00]">
                      {t.faqs}
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy-policy" className="hover:text-[#D9FF00]">
                      {t.privacyPolicy}
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="hover:text-[#D9FF00]">
                      {t.termsConditions}
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 4: Contact Us */}
              <div>
                <h3 className="mb-3 md:mb-4 text-xs md:text-sm font-extrabold uppercase tracking-wider text-white">
                  {t.contactUs}
                </h3>
                {/* Mobile Contact Action Buttons (mfsupps-style) */}
                <div className="flex flex-col gap-2.5 md:hidden">
                  <a
                    href={`tel:${STORE_INFO.phoneRaw}`}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#243424] bg-[#111611] px-4 py-2.5 text-xs font-bold text-white transition hover:border-[#D9FF00]"
                  >
                    <PhoneCall className="h-4 w-4 text-[#D9FF00]" />
                    <span dir="ltr" className="tabular-nums">
                      {STORE_INFO.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={STORE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#243424] bg-[#111611] px-4 py-2.5 text-xs font-bold text-white transition hover:border-[#25D366]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    <span dir="ltr" className="tabular-nums">
                      WhatsApp {STORE_INFO.phoneDisplay}
                    </span>
                  </a>
                  <p className="text-center text-[11px] font-semibold text-[#94A394]">
                    {t.reply247}
                  </p>
                </div>

                {/* Desktop Contact Info */}
                <div className="hidden md:block space-y-3 text-xs text-[#94A394]">
                  <p className="font-black text-[#D9FF00]">{STORE_INFO.slogan}</p>
                  <p className="leading-relaxed text-white/80">
                    {locale === "ar" ? STORE_INFO.locationNameAr : STORE_INFO.locationNameEn}
                  </p>
                  <p>
                    <span className="block text-[#94A394]">
                      {locale === "ar" ? "توصيل سريع - اتصل بنا:" : "Fast Delivery Call Us:"}
                    </span>
                    <a
                      href={`tel:${STORE_INFO.phoneRaw}`}
                      dir="ltr"
                      className="inline-block text-sm font-extrabold text-[#D9FF00] tabular-nums"
                    >
                      {STORE_INFO.phoneDisplay}
                    </a>
                  </p>
                  <p className="inline-flex items-center gap-1.5 rounded-full border border-[#243424] bg-[#111611] px-3 py-1 text-[11px] font-bold text-[#D9FF00]">
                    <span className="h-2 w-2 rounded-full bg-[#24D800]" />
                    {t.reply247}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Payment Strip & Copyright */}
            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#1A241A] pt-6 md:flex-row md:pe-16">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#243424] bg-[#111611] px-3.5 py-1.5 text-[11px] font-extrabold text-white">
                  <Banknote className="h-3.5 w-3.5 text-[#D9FF00]" />
                  {locale === "ar" ? "الدفع عند الاستلام" : "Cash on Delivery"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9FF00]/40 bg-[#0B3D1C]/40 px-3.5 py-1.5 text-[11px] font-extrabold text-[#D9FF00]">
                  <Wallet className="h-3.5 w-3.5" />
                  {locale === "ar"
                    ? "محفظة إلكترونية (خصم 50% توصيل)"
                    : "E-Wallet (50% Off Delivery)"}
                </span>
              </div>
              <p className="text-xs text-[#94A394]">{t.rightsReserved}</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Liquid Glass Floating Pill Bottom Dock */}
      <div className="fixed inset-x-4 bottom-5 z-40 rounded-full border border-white/20 bg-[#0B140C]/45 px-4 py-2.5 text-white shadow-[0_10px_36px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-2xl backdrop-saturate-150 md:hidden">
        <div className="grid grid-cols-5 items-center text-center text-[10px] font-bold">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label={t.menu}
            className="flex flex-col items-center gap-0.5 text-white/90 hover:text-[#D9FF00]"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link
            href="/shop"
            aria-label={t.shop}
            className="flex flex-col items-center gap-0.5 text-white/90 hover:text-[#D9FF00]"
          >
            <ShoppingBag className="h-5 w-5" />
          </Link>
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              setTimeout(() => {
                document.getElementById("store-search-input")?.focus();
              }, 260);
            }}
            aria-label={t.searchPrefix}
            className="flex flex-col items-center gap-0.5 text-[#D9FF00] hover:text-white"
          >
            <Search className="h-5 w-5" />
          </button>
          <a
            href={STORE_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={t.whatsapp}
            className="flex flex-col items-center gap-0.5 text-[#25D366]"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={openCart}
            aria-label={t.cart}
            className="relative flex flex-col items-center gap-0.5 text-white/90 hover:text-[#D9FF00]"
          >
            <span className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1.5 -end-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D9FF00] px-1 text-[9px] font-black text-[#070A07]">
                {cartCount}
              </span>
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
