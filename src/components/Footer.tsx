"use client";

import React from "react";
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

  return (
    <>
      <footer className="mt-16 pb-16 md:pb-0 lg:ps-14">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          {/* Top 4-column Trust/Value Strip (Lion Fitness Obsidian & Volt Identity) */}
          <div className="grid grid-cols-2 gap-4 rounded-t-3xl border-x border-t border-[#1E2A1E] bg-[#111611] px-6 py-6 text-white md:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D9FF00]/25 bg-[#D9FF00]/10 text-[#D9FF00]">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-white">{t.trustFastShipping}</p>
                <p className="text-xs text-[#94A394]">{t.trustFastShippingSub}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D9FF00]/25 bg-[#D9FF00]/10 text-[#D9FF00]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-white">{t.trustOnlinePayment}</p>
                <p className="text-xs text-[#94A394]">{t.trustOnlinePaymentSub}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D9FF00]/25 bg-[#D9FF00]/10 text-[#D9FF00]">
                <Headphones className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-white">{t.trustSupport}</p>
                <p className="text-xs text-[#94A394]">{t.trustSupportSub}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D9FF00]/25 bg-[#D9FF00]/10 text-[#D9FF00]">
                <RotateCcw className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-white">{t.trustReturns}</p>
                <p className="text-xs text-[#94A394]">{t.trustReturnsSub}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main 4-Column Obsidian Footer */}
        <div className="relative overflow-hidden border-t border-[#1E2A1E] bg-[#0B0F0B] text-white">
          <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
              {/* Col 1: Brand & Social Icons */}
              <div className="space-y-4">
                <LionLogo />
                <p className="text-xs leading-relaxed text-[#94A394]">
                  {t.brandTagline}
                </p>
                <div className="flex items-center gap-2.5 pt-1">
                  <a
                    href={STORE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:scale-110"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={STORE_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1877F2] text-white transition hover:scale-110"
                  >
                    <FacebookIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={STORE_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white transition hover:scale-110"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={STORE_INFO.tiktokUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="TikTok"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#2A3B2A] bg-[#141A14] text-white transition hover:scale-110"
                  >
                    <TikTokIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Col 2: Important Categories */}
              <div>
                <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-white">
                  {t.importantCategories}
                </h3>
                <ul className="space-y-2.5 text-xs text-[#94A394]">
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

              {/* Col 3: Useful Links */}
              <div>
                <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-white">
                  {t.usefulLinks}
                </h3>
                <ul className="space-y-2.5 text-xs text-[#94A394]">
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
                <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-white">
                  {t.contactUs}
                </h3>
                <div className="space-y-3 text-xs text-[#94A394]">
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
