"use client";

import React from "react";
import Link from "next/link";
import {
  Truck,
  CreditCard,
  Headphones,
  RotateCcw,
  Menu,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";
import { LionLogo } from "./Logo";
import { useStore } from "@/context/StoreContext";
import { STORE_INFO } from "@/data/stores";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./SocialIcons";

export function Footer() {
  const { locale, t, cartCount, openCart, setMobileMenuOpen } = useStore();

  return (
    <>
      <footer className="mt-16 pb-16 md:pb-0 lg:ps-14">
        <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-8">
          {/* Top 4-column Trust/Value Strip */}
          <div className="grid grid-cols-2 gap-4 rounded-t-3xl bg-[#0B7A2F] px-6 py-6 text-white md:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-[#24D800]">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold">{t.trustFastShipping}</p>
                <p className="text-xs text-white/80">{t.trustFastShippingSub}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-[#24D800]">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold">{t.trustOnlinePayment}</p>
                <p className="text-xs text-white/80">{t.trustOnlinePaymentSub}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-[#24D800]">
                <Headphones className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold">{t.trustSupport}</p>
                <p className="text-xs text-white/80">{t.trustSupportSub}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-[#24D800]">
                <RotateCcw className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold">{t.trustReturns}</p>
                <p className="text-xs text-white/80">{t.trustReturnsSub}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main 4-Column Dark Green Footer */}
        <div className="bg-[#0B3D1C] text-white">
          <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
              {/* Col 1: Brand & Social Icons */}
              <div className="space-y-4">
                <LionLogo />
                <p className="text-xs leading-relaxed text-white/75">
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
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#151515] text-white transition hover:scale-110"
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
                <ul className="space-y-2.5 text-xs text-white/80">
                  <li>
                    <Link href="/shop?category=protein" className="hover:text-[#24D800]">
                      {locale === "ar" ? "البروتين" : "Protein"}
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?category=creatine" className="hover:text-[#24D800]">
                      {locale === "ar" ? "الكرياتين" : "Creatine"}
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?category=pre-workout" className="hover:text-[#24D800]">
                      {locale === "ar" ? "بري ورك أوت" : "Pre-Workout"}
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?vertical=healthy_meals" className="hover:text-[#24D800]">
                      {locale === "ar" ? "الوجبات الصحية اليومية" : "Healthy Fit Meals"}
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?vertical=equipment" className="hover:text-[#24D800]">
                      {locale === "ar" ? "المعدات الرياضية" : "Sports Equipment"}
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?category=bundles" className="hover:text-[#24D800]">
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
                <ul className="space-y-2.5 text-xs text-white/80">
                  <li>
                    <Link href="/about" className="hover:text-[#24D800]">
                      {t.aboutUs}
                    </Link>
                  </li>
                  <li>
                    <Link href="/stores" className="hover:text-[#24D800]">
                      {t.navStores}
                    </Link>
                  </li>
                  <li>
                    <Link href="/delivery-return" className="hover:text-[#24D800]">
                      {t.navDelivery}
                    </Link>
                  </li>
                  <li>
                    <Link href="/contacts" className="hover:text-[#24D800]">
                      {t.navContacts}
                    </Link>
                  </li>
                  <li>
                    <Link href="/faqs" className="hover:text-[#24D800]">
                      {t.faqs}
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy-policy" className="hover:text-[#24D800]">
                      {t.privacyPolicy}
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="hover:text-[#24D800]">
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
                <div className="space-y-3 text-xs text-white/85">
                  <p className="font-bold text-[#24D800]">{STORE_INFO.slogan}</p>
                  <p className="leading-relaxed text-white/80">{STORE_INFO.locationName}</p>
                  <p>
                    <span className="block text-white/60">
                      {locale === "ar" ? "توصيل سريع - اتصل بنا:" : "Fast Delivery Call Us:"}
                    </span>
                    <a
                      href={`tel:${STORE_INFO.phoneRaw}`}
                      className="text-sm font-extrabold text-[#24D800]"
                    >
                      {STORE_INFO.phoneDisplay}
                    </a>
                  </p>
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#24D800]">
                    <span className="h-2 w-2 rounded-full bg-[#24D800]" />
                    {t.reply247}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Payment Strip & Copyright */}
            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 md:flex-row">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <img
                  src="/images/mfs/payment-strip.png"
                  alt="Visa Mastercard Meeza valU Souhoola Halan"
                  className="h-8 w-auto rounded-lg bg-white px-2 py-1 object-contain"
                />
                <span className="rounded-md bg-white px-2.5 py-1 text-[10px] font-extrabold text-[#0B3D1C]">
                  Apple Pay
                </span>
                <span className="rounded-md bg-white px-2.5 py-1 text-[10px] font-extrabold text-[#0B3D1C]">
                  Sympl
                </span>
              </div>
              <p className="text-xs text-white/70">{t.rightsReserved}</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Right-Edge Social Bar (Real Icons) */}
      <div className="fixed end-0 top-1/2 z-30 hidden -translate-y-1/2 flex-col overflow-hidden rounded-s-xl shadow-lg md:flex">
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
          className="flex h-10 w-10 items-center justify-center bg-[#151515] text-white transition hover:opacity-90"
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
        <span className="absolute -top-0.5 -end-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-red-500" />
      </a>

      {/* Mobile Bottom Sticky Dock */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0B3D1C] px-4 py-2 text-white shadow-2xl md:hidden">
        <div className="grid grid-cols-4 text-center text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="flex flex-col items-center gap-0.5 text-white/90 hover:text-[#24D800]"
          >
            <Menu className="h-5 w-5" />
            <span>{t.menu}</span>
          </button>
          <Link
            href="/shop"
            className="flex flex-col items-center gap-0.5 text-white/90 hover:text-[#24D800]"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>{t.shop}</span>
          </Link>
          <a
            href={STORE_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-0.5 text-[#24D800]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>{t.whatsapp}</span>
          </a>
          <button
            type="button"
            onClick={openCart}
            className="relative flex flex-col items-center gap-0.5 text-white/90 hover:text-[#24D800]"
          >
            <span className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -end-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#24D800] px-1 text-[9px] font-extrabold text-[#0B3D1C]">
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
