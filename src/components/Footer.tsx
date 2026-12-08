"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  Truck,
  ShieldCheck,
  Headphones,
  RotateCcw,
  Menu,
  ShoppingBag,
  ShoppingCart,
  Wallet,
  Banknote,
} from "lucide-react";
import { LionLogo } from "./Logo";
import { FooterLiquidCanvas } from "./FooterLiquidCanvas";
import { useStore } from "@/context/StoreContext";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./SocialIcons";

export function Footer() {
  const { locale, t, cartCount, openCart, setMobileMenuOpen, siteSettings: STORE_INFO } = useStore();
  const pointerRef = useRef<{
    x: number;
    y: number;
    active: boolean;
    ripples: Array<{ x: number; y: number; r: number; alpha: number }>;
  }>({ x: 0, y: 0, active: false, ripples: [] });
  const lastRippleRef = useRef(0);
  const lingerTimeoutRef = useRef<number | null>(null);

  const updatePointerAt = (
    clientX: number,
    clientY: number,
    el: HTMLDivElement,
    linger = false
  ) => {
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    pointerRef.current.x = x;
    pointerRef.current.y = y;
    pointerRef.current.active = true;

    if (lingerTimeoutRef.current) {
      window.clearTimeout(lingerTimeoutRef.current);
      lingerTimeoutRef.current = null;
    }
    if (linger) {
      lingerTimeoutRef.current = window.setTimeout(() => {
        pointerRef.current.active = false;
      }, 850);
    }

    const now = performance.now();
    if (now - lastRippleRef.current > 90) {
      lastRippleRef.current = now;
      pointerRef.current.ripples.push({ x, y, r: 8, alpha: 0.32 });
      if (pointerRef.current.ripples.length > 8) {
        pointerRef.current.ripples.shift();
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointerAt(e.clientX, e.clientY, e.currentTarget, e.pointerType !== "mouse");
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointerAt(e.clientX, e.clientY, e.currentTarget, true);
  };

  const handleTouchStartOrMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    updatePointerAt(touch.clientX, touch.clientY, e.currentTarget, true);
  };

  return (
    <>
      <footer className="mt-16 pb-16 md:pb-0 lg:ps-14">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          {/* Top 4-column Trust/Value Strip */}
          <div className="grid grid-cols-2 gap-4 rounded-t-3xl border-x border-t border-[#243424] bg-gradient-to-r from-[#0B3D1C] via-[#0B7A2F] to-[#0B3D1C] px-6 py-6 text-white md:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black/30 text-[#D9FF00]">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold">{t.trustFastShipping}</p>
                <p className="text-xs text-white/80">{t.trustFastShippingSub}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black/30 text-[#D9FF00]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold">{t.trustOnlinePayment}</p>
                <p className="text-xs text-white/80">{t.trustOnlinePaymentSub}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black/30 text-[#D9FF00]">
                <Headphones className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold">{t.trustSupport}</p>
                <p className="text-xs text-white/80">{t.trustSupportSub}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-black/30 text-[#D9FF00]">
                <RotateCcw className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold">{t.trustReturns}</p>
                <p className="text-xs text-white/80">{t.trustReturnsSub}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main 4-Column Obsidian Footer with Interactive Liquid Canvas */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => {
            pointerRef.current.active = false;
          }}
          onTouchStart={handleTouchStartOrMove}
          onTouchMove={handleTouchStartOrMove}
          className="relative overflow-hidden border-t border-[#1E2A1E] bg-[#0B0F0B] text-white"
        >
          <FooterLiquidCanvas pointerRef={pointerRef} />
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

      {/* Floating Right-Edge Social Bar */}
      <div className="fixed end-0 top-1/2 z-30 hidden -translate-y-1/2 flex-col overflow-hidden rounded-s-xl border border-e-0 border-[#243424] shadow-lg md:flex">
        <a
          href={STORE_INFO.facebookUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
          className="flex h-10 w-10 items-center justify-center bg-[#1877F2] text-white transition hover:opacity-90"
        >
          <FacebookIcon className="h-4 w-4" />
        </a>
        <a
          href={STORE_INFO.instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="flex h-10 w-10 items-center justify-center bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white transition hover:opacity-90"
        >
          <InstagramIcon className="h-4 w-4" />
        </a>
        <a
          href={STORE_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="flex h-10 w-10 items-center justify-center bg-[#25D366] text-white transition hover:opacity-90"
        >
          <WhatsAppIcon className="h-4 w-4" />
        </a>
        <a
          href={STORE_INFO.tiktokUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="TikTok"
          className="flex h-10 w-10 items-center justify-center bg-[#141A14] text-white transition hover:opacity-90"
        >
          <TikTokIcon className="h-4 w-4" />
        </a>
      </div>

      {/* Floating WhatsApp FAB */}
      <a
        href={STORE_INFO.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-20 end-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110 md:bottom-6 md:end-6"
        aria-label="WhatsApp Support"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="absolute -top-0.5 -end-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#070A07] bg-[#D9FF00]" />
      </a>

      {/* Mobile Bottom Sticky Dock */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#1E2A1E] bg-[#0B0F0B]/95 px-4 py-2 text-white shadow-2xl backdrop-blur-md md:hidden">
        <div className="grid grid-cols-4 text-center text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="flex flex-col items-center gap-0.5 text-white/90 hover:text-[#D9FF00]"
          >
            <Menu className="h-5 w-5" />
            <span>{t.menu}</span>
          </button>
          <Link
            href="/shop"
            className="flex flex-col items-center gap-0.5 text-white/90 hover:text-[#D9FF00]"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>{t.shop}</span>
          </Link>
          <a
            href={STORE_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-0.5 text-[#25D366]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>{t.whatsapp}</span>
          </a>
          <button
            type="button"
            onClick={openCart}
            className="relative flex flex-col items-center gap-0.5 text-white/90 hover:text-[#D9FF00]"
          >
            <span className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -end-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D9FF00] px-1 text-[9px] font-black text-[#070A07]">
                  {cartCount}
                </span>
              )}
            </span>
            <span>{t.cart}</span>
          </button>
        </div>
      </div>
    </>
  );
}
