"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Menu,
  X,
  Globe,
  Heart,
  User,
  ArrowLeftRight,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CategoryGraphic } from "./CategoryIcon";
import {
  SIDEBAR_CATEGORIES,
  NAV_ITEMS,
  getCategoryHref,
  getCategoryFeaturedProducts,
} from "@/data/navigation";
import { formatEGP } from "@/data/catalog";
import { Category } from "@/types/store";

export function CategoryRail() {
  const {
    locale,
    dir,
    t,
    toggleLocale,
    categories: liveCategories,
    products: liveProducts,
    isCategoryDrawerOpen,
    setCategoryDrawerOpen,
    isMobileMenuOpen,
    setMobileMenuOpen,
    setAccountDrawerOpen,
    wishlist,
    compareList,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [isHovered, setIsHovered] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);
  const [mobileTab, setMobileTab] = useState<"categories" | "menu">("categories");
  const [expandedMobileCatId, setExpandedMobileCatId] = useState<string | null>(null);
  const [expandedMobileNavId, setExpandedMobileNavId] = useState<string | null>(null);

  const desktopExpanded = isHovered || isCategoryDrawerOpen;
  const activeFlyoutCat = desktopExpanded ? hoveredCategory : null;

  const closeDesktopSidebar = () => {
    setIsHovered(false);
    setHoveredCategory(null);
    setCategoryDrawerOpen(false);
  };

  const ChevronArrow = dir === "rtl" ? ChevronLeft : ChevronRight;

  return (
    <>
      {/* Dimmed Backdrop when Desktop Sidebar / Megamenu is Expanded */}
      <div
        onClick={closeDesktopSidebar}
        className={`fixed inset-0 z-30 hidden bg-black/70 backdrop-blur-[2px] transition-opacity duration-300 lg:block ${
          desktopExpanded ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Desktop Persistent Sticky Left Rail -> Smoothly Expands + Dynamic Flyout Megamenu */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setHoveredCategory(null);
        }}
        className="fixed top-0 bottom-0 start-0 z-40 hidden lg:flex"
      >
        {/* Main Dark Obsidian Sidebar Column */}
        <aside
          className={`flex h-full flex-col border-e border-[#1E2A1E] bg-[#0B0F0B] text-white shadow-2xl transition-all duration-300 ease-out ${
            desktopExpanded ? "w-[272px]" : "w-14"
          }`}
        >
          {/* Top Menu Header */}
          <div className="p-2.5">
            <button
              type="button"
              onClick={() => {
                if (isCategoryDrawerOpen) {
                  closeDesktopSidebar();
                } else {
                  setCategoryDrawerOpen(true);
                }
              }}
              aria-label={t.allCategories}
              className={`flex items-center overflow-hidden rounded-full bg-[#D9FF00] text-[#070A07] shadow-sm transition-all duration-300 hover:bg-white ${
                desktopExpanded ? "w-full gap-3 px-4 py-2.5" : "h-9 w-9 justify-center"
              }`}
            >
              <Menu className="h-5 w-5 shrink-0" />
              <span
                className={`whitespace-nowrap text-sm font-black transition-opacity duration-200 ${
                  desktopExpanded ? "opacity-100" : "opacity-0 w-0"
                }`}
              >
                {locale === "ar" ? "القائمة" : "Menu"}
              </span>
            </button>
          </div>

          {/* Unified Category Items */}
          <nav className="flex-1 overflow-y-auto overflow-x-hidden py-1 no-scrollbar">
            {liveCategories.map((cat) => {
              const isActive = activeFlyoutCat?.id === cat.id;
              return (
                <Link
                  key={cat.id}
                  href={getCategoryHref(cat)}
                  onMouseEnter={() => setHoveredCategory(cat)}
                  onClick={closeDesktopSidebar}
                  title={!desktopExpanded ? cat.name[locale] : undefined}
                  className={`flex items-center transition-colors duration-150 ${
                    desktopExpanded
                      ? "justify-between px-4 py-2.5 text-[13px] font-semibold"
                      : "justify-center py-2.5"
                  } ${
                    isActive
                      ? "bg-[#172217] text-[#D9FF00]"
                      : "text-white/85 hover:bg-[#141D14] hover:text-[#D9FF00]"
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <CategoryGraphic category={cat} locale={locale} size="sm" />
                    {desktopExpanded && (
                      <span className="truncate">{cat.name[locale]}</span>
                    )}
                  </span>
                  {desktopExpanded && (
                    <ChevronArrow className="h-3.5 w-3.5 shrink-0 text-[#94A394]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Language Switcher Row */}
          <div className="border-t border-[#1E2A1E] p-2.5">
            <button
              type="button"
              onClick={toggleLocale}
              title={locale === "en" ? "Switch to Arabic" : "التبديل للإنجليزية"}
              className={`flex w-full items-center rounded-xl py-2 text-[13px] font-semibold text-white/85 transition hover:bg-[#141D14] hover:text-[#D9FF00] ${
                desktopExpanded ? "justify-between px-2.5" : "justify-center"
              }`}
            >
              <span className="flex items-center gap-3">
                <Globe className="h-5 w-5 shrink-0 text-[#D9FF00]" />
                {desktopExpanded && (
                  <span>{locale === "en" ? "English" : "العربية"}</span>
                )}
              </span>
              {desktopExpanded && <ChevronArrow className="h-3.5 w-3.5 text-[#94A394]" />}
            </button>
          </div>
        </aside>

        {/* Dark Obsidian 420px Dynamic Megamenu Flyout Panel */}
        <div
          className={`h-full overflow-y-auto border-e border-[#1E2A1E] bg-[#111611] text-white shadow-2xl transition-all duration-250 ease-out ${
            activeFlyoutCat
              ? "w-[420px] opacity-100 translate-x-0 pointer-events-auto"
              : "w-0 opacity-0 pointer-events-none overflow-hidden"
          }`}
        >
          {activeFlyoutCat && (
            <div className="w-[420px] p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-extrabold text-white">
                  {activeFlyoutCat.name[locale]}
                </h4>
                <Link
                  href={getCategoryHref(activeFlyoutCat)}
                  onClick={closeDesktopSidebar}
                  className="text-xs font-extrabold text-[#D9FF00] hover:underline"
                >
                  {locale === "ar" ? "عرض الكل" : "View all"} ({activeFlyoutCat.count})
                </Link>
              </div>

              {activeFlyoutCat.subcategories && activeFlyoutCat.subcategories.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {activeFlyoutCat.subcategories.map((sub) => (
                    <Link
                      key={sub.label.en}
                      href={getCategoryHref(activeFlyoutCat)}
                      onClick={closeDesktopSidebar}
                      className="rounded-lg border border-[#243424] bg-[#0B100B] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-white/90 transition hover:border-[#D9FF00] hover:text-[#D9FF00]"
                    >
                      {sub.label[locale]}
                    </Link>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#243424] bg-gradient-to-r from-[#0B3D1C]/60 to-[#141E14] p-4">
                <div className="space-y-2.5">
                  <p className="text-sm font-extrabold leading-snug text-white">
                    {activeFlyoutCat.promoTitle?.[locale] ?? activeFlyoutCat.name[locale]}
                  </p>
                  <Link
                    href={getCategoryHref(activeFlyoutCat)}
                    onClick={closeDesktopSidebar}
                    className="inline-block rounded-lg bg-[#D9FF00] px-3.5 py-1.5 text-xs font-black text-[#070A07] shadow-sm transition hover:bg-white"
                  >
                    {locale === "ar" ? "تسوق الآن" : "To Shop"}
                  </Link>
                </div>
                <img
                  src={activeFlyoutCat.image}
                  alt={activeFlyoutCat.name[locale]}
                  className="h-24 w-24 shrink-0 object-contain drop-shadow-md"
                />
              </div>

              <div>
                <h4 className="mb-3 text-base font-extrabold text-white">
                  {locale === "ar" ? "الأكثر مبيعاً" : "Best Sellers"}
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {getCategoryFeaturedProducts(activeFlyoutCat).map((prod) => {
                    const price = prod.salePrice ?? prod.price;
                    const wished = isWishlisted(prod.id);
                    return (
                      <div
                        key={prod.id}
                        className="group relative flex flex-col rounded-xl border border-[#1E2A1E] bg-[#0B100B] p-2.5 transition hover:border-[#D9FF00]"
                      >
                        <div className="relative mb-2 aspect-square rounded-lg bg-[#161F16] p-2">
                          <Link
                            href={`/product/${prod.slug}`}
                            onClick={closeDesktopSidebar}
                            className="block h-full w-full"
                          >
                            <img
                              src={prod.images[0]}
                              alt={prod.name[locale]}
                              className="h-full w-full object-contain"
                            />
                          </Link>
                          {prod.discountPercent && (
                            <span className="absolute start-1.5 top-1.5 rounded-full bg-[#D9FF00] px-2 py-0.5 text-[10px] font-black text-[#070A07]">
                              -{prod.discountPercent}%
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleWishlist(prod.id)}
                            aria-label={t.addToWishlist}
                            className={`absolute end-1.5 top-1.5 rounded-full bg-[#111611] p-1 shadow-sm ${
                              wished ? "text-red-500" : "text-[#94A394]"
                            }`}
                          >
                            <Heart className={`h-3 w-3 ${wished ? "fill-current" : ""}`} />
                          </button>
                        </div>
                        <Link
                          href={`/product/${prod.slug}`}
                          onClick={closeDesktopSidebar}
                          className="line-clamp-2 text-[11px] font-bold text-white hover:text-[#D9FF00]"
                        >
                          {prod.name[locale]}
                        </Link>
                        <p className="mt-0.5 text-[10px] text-[#94A394]">{prod.brandName}</p>
                        <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                          {prod.salePrice && (
                            <span className="text-[10px] text-[#94A394] line-through">
                              {formatEGP(prod.price, locale)}
                            </span>
                          )}
                          <span className="text-xs font-extrabold text-[#D9FF00]">
                            {formatEGP(price, locale)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dark Obsidian Mobile & Tablet Slide-In Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
          onClick={() => setMobileMenuOpen(false)}
        />
        <div
          className={`fixed top-0 bottom-0 start-0 z-10 flex w-[85vw] max-w-[330px] flex-col border-e border-[#1E2A1E] bg-[#0B0F0B] text-white shadow-2xl transition-transform duration-300 ease-out ${
            isMobileMenuOpen
              ? "translate-x-0"
              : dir === "rtl"
              ? "translate-x-full"
              : "-translate-x-full"
          }`}
        >
          {/* Top 2 Tabs: CATEGORIES | MENU */}
          <div className="grid grid-cols-2 border-b border-[#1E2A1E] bg-[#111611] relative">
            <button
              type="button"
              onClick={() => setMobileTab("categories")}
              className={`py-3.5 text-xs font-extrabold uppercase tracking-wider transition ${
                mobileTab === "categories"
                  ? "border-b-2 border-[#D9FF00] bg-[#0B0F0B] text-[#D9FF00]"
                  : "text-[#94A394]"
              }`}
            >
              {locale === "ar" ? "الأقسام" : "CATEGORIES"}
            </button>
            <button
              type="button"
              onClick={() => setMobileTab("menu")}
              className={`py-3.5 text-xs font-extrabold uppercase tracking-wider transition ${
                mobileTab === "menu"
                  ? "border-b-2 border-[#D9FF00] bg-[#0B0F0B] text-[#D9FF00]"
                  : "text-[#94A394]"
              }`}
            >
              {locale === "ar" ? "القائمة" : "MENU"}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close drawer"
              className="absolute end-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#94A394] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#1A241A]">
            {mobileTab === "categories" ? (
              <>
                {liveCategories.map((cat) => {
                  const isOpen = expandedMobileCatId === cat.id;
                  return (
                    <div key={cat.id}>
                      <div className="flex items-center justify-between">
                        <Link
                          href={getCategoryHref(cat)}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex flex-1 items-center gap-3 px-4 py-3 text-xs font-semibold transition ${
                            isOpen ? "text-[#D9FF00]" : "text-white/90"
                          }`}
                        >
                          <CategoryGraphic category={cat} locale={locale} size="sm" />
                          <span>{cat.name[locale]}</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileCatId((prev) =>
                              prev === cat.id ? null : cat.id
                            )
                          }
                          aria-label="Expand subcategories"
                          className="border-s border-[#1A241A] px-4 py-3 text-[#94A394] hover:text-[#D9FF00]"
                        >
                          {isOpen ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronArrow className="h-4 w-4" />
                          )}
                        </button>
                      </div>

                      <div
                        className={`overflow-hidden bg-[#111611] transition-all duration-250 ease-out ${
                          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="space-y-1 px-4 py-2.5">
                          {cat.subcategories?.map((sub) => (
                            <Link
                              key={sub.label.en}
                              href={getCategoryHref(cat)}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block rounded-lg px-2 py-1.5 text-[11px] font-bold text-[#94A394] hover:bg-[#192419] hover:text-[#D9FF00]"
                            >
                              • {sub.label[locale]}
                            </Link>
                          ))}
                          <Link
                            href={getCategoryHref(cat)}
                            onClick={() => setMobileMenuOpen(false)}
                            className="mt-1 inline-block text-[11px] font-extrabold text-[#D9FF00] underline"
                          >
                            {locale === "ar" ? "تصفح القسم" : "Shop All"} ({cat.count})
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={toggleLocale}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-xs font-semibold text-white/90 hover:bg-[#141D14]"
                >
                  <span className="flex items-center gap-3">
                    <Globe className="h-4 w-4 text-[#D9FF00]" />
                    <span>{locale === "en" ? "English → العربية" : "العربية → English"}</span>
                  </span>
                  <ChevronArrow className="h-4 w-4 text-[#94A394]" />
                </button>
              </>
            ) : (
              <>
                {NAV_ITEMS.map((item) => {
                  const isOpen = expandedMobileNavId === item.id;
                  return (
                    <div key={item.id}>
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex-1 px-4 py-3.5 text-xs font-bold text-white/90 hover:text-[#D9FF00]"
                        >
                          {item.label[locale]}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileNavId((prev) =>
                              prev === item.id ? null : item.id
                            )
                          }
                          className="border-s border-[#1A241A] px-4 py-3.5 text-[#94A394]"
                          aria-label="Expand menu item"
                        >
                          {isOpen ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronArrow className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                      <div
                        className={`overflow-hidden bg-[#111611] transition-all duration-250 ${
                          isOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="space-y-1 px-4 py-2.5">
                          <p className="mb-1 text-[11px] text-[#94A394]">
                            {item.summary[locale]}
                          </p>
                          {item.subLinks.map((sub) => (
                            <Link
                              key={sub.label.en}
                              href={sub.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block rounded-lg px-2 py-1 text-[11px] font-bold text-[#D9FF00] hover:bg-[#192419]"
                            >
                              → {sub.label[locale]}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}

                <Link
                  href="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3.5 text-xs font-bold text-white/90"
                >
                  <span className="flex items-center gap-2.5">
                    <Heart className="h-4 w-4 text-[#D9FF00]" />
                    <span>{t.wishlist}</span>
                  </span>
                  <span className="rounded-full bg-[#172217] px-2 py-0.5 text-[11px] font-extrabold text-[#D9FF00]">
                    {wishlist.length}
                  </span>
                </Link>

                <Link
                  href="/compare"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3.5 text-xs font-bold text-white/90"
                >
                  <span className="flex items-center gap-2.5">
                    <ArrowLeftRight className="h-4 w-4 text-[#D9FF00]" />
                    <span>{t.compare}</span>
                  </span>
                  <span className="rounded-full bg-[#172217] px-2 py-0.5 text-[11px] font-extrabold text-[#D9FF00]">
                    {compareList.length}
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAccountDrawerOpen(true);
                  }}
                  className="flex w-full items-center gap-2.5 px-4 py-3.5 text-xs font-bold text-white/90"
                >
                  <User className="h-4 w-4 text-[#D9FF00]" />
                  <span>{t.myAccount}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
