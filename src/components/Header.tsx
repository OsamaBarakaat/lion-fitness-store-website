"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  PhoneCall,
  Globe,
  Menu,
  User,
  Heart,
  ShoppingCart,
  ChevronDown,
  X,
  ArrowLeftRight,
} from "lucide-react";
import { LionLogo } from "./Logo";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/data/catalog";
import { API_URL, mapApiProduct } from "@/lib/backend";
import { NAV_ITEMS } from "@/data/navigation";
import { Product } from "@/types/store";

export function Header() {
  const {
    locale,
    t,
    setLocale,
    toggleLocale,
    products: PRODUCTS,
    siteSettings: STORE_INFO,
    cartCount,
    cartSubtotal,
    openCart,
    wishlist,
    compareList,
    setCategoryDrawerOpen,
    setMobileMenuOpen,
    setAccountDrawerOpen,
  } = useStore();

  const router = useRouter();
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % t.searchTerms.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [t.searchTerms.length]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const [searchResults, setSearchResults] = useState<Product[]>([]);

  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setSearchResults([]);
      return;
    }
    const timer = setTimeout(() => {
      fetch(`${API_URL}/products?q=${encodeURIComponent(q)}&limit=8`, {
        cache: "no-store",
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.items)) {
            setSearchResults(data.items.map(mapApiProduct));
          } else if (Array.isArray(data)) {
            setSearchResults(data.map(mapApiProduct));
          }
        })
        .catch(() => {
          const ql = q.toLowerCase();
          setSearchResults(
            PRODUCTS.filter(
              (p) =>
                p.name.en.toLowerCase().includes(ql) ||
                p.name.ar.toLowerCase().includes(ql) ||
                p.brandName.toLowerCase().includes(ql)
            ).slice(0, 8)
          );
        });
    }, 220);
    return () => clearTimeout(timer);
  }, [query, PRODUCTS]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchFocused(false);
    router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  const AnimatedPlaceholder = ({ compact = false }: { compact?: boolean }) =>
    query.length === 0 ? (
      <div
        className={`pointer-events-none absolute inset-y-0 start-4 end-2 flex items-center gap-1.5 overflow-hidden ${
          compact ? "text-xs" : "text-sm"
        }`}
      >
        <span className="shrink-0 font-medium text-[#94A394]">{t.searchPrefix}</span>
        <span
          key={`${locale}-${placeholderIndex}`}
          className="truncate font-bold text-[#D9FF00] animate-lf-word-slide"
        >
          {t.searchTerms[placeholderIndex]}
        </span>
      </div>
    ) : null;

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#1E2A1E] bg-[#070A07]/95 text-white shadow-xl backdrop-blur-md">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:ps-20 lg:pe-8">
        {/* Top Row */}
        <div className="flex items-center justify-between gap-3 py-3 lg:gap-6">
          <Link href="/" data-header-logo="true" className="shrink-0">
            <LionLogo />
          </Link>

          {/* Dark Obsidian Pill Live Search Bar with Lion Volt Button */}
          <div ref={searchRef} className="relative flex-1 max-w-2xl hidden md:block">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center rounded-full border border-[#243424] bg-[#111611] p-1 shadow-inner focus-within:border-[#D9FF00]/70"
            >
              <div className="relative flex-1 min-w-0">
                <AnimatedPlaceholder />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  aria-label={t.searchPrefix}
                  className="w-full bg-transparent px-4 py-1.5 text-sm text-white focus:outline-none"
                />
              </div>
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="me-1 rounded-full p-1 text-[#94A394] hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="submit"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D9FF00] text-[#070A07] transition hover:bg-white"
                aria-label="Search"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>

            {/* Predictive Live Dropdown */}
            {searchFocused && query.trim().length > 0 && (
              <div className="absolute start-0 end-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[#243424] bg-[#111611] text-white shadow-2xl">
                {searchResults.length > 0 ? (
                  <>
                    <div className="max-h-96 divide-y divide-[#1E2A1E] overflow-y-auto">
                      {searchResults.map((product) => {
                        const activePrice = product.salePrice ?? product.price;
                        return (
                          <Link
                            key={product.id}
                            href={`/product/${product.slug}`}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-[#172117]"
                          >
                            <img
                              src={product.images[0]}
                              alt={product.name[locale]}
                              className="h-12 w-12 rounded-lg border border-[#243424] object-contain bg-[#182218] p-1"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-white">
                                {product.name[locale]}
                              </p>
                              <p className="text-xs text-[#94A394]">
                                {product.brandName} • {product.categoryName[locale]}
                              </p>
                            </div>
                            <div className="text-end shrink-0">
                              {product.salePrice && (
                                <p className="text-[11px] text-[#94A394] line-through">
                                  {formatEGP(product.price, locale)}
                                </p>
                              )}
                              <p className="text-sm font-bold text-[#D9FF00]">
                                {formatEGP(activePrice, locale)}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                    <Link
                      href={`/shop?q=${encodeURIComponent(query.trim())}`}
                      onClick={() => setSearchFocused(false)}
                      className="block bg-[#162016] py-2.5 text-center text-xs font-extrabold text-[#D9FF00] transition hover:bg-[#D9FF00] hover:text-[#070A07]"
                    >
                      {t.viewAllResults} ({searchResults.length}+)
                    </Link>
                  </>
                ) : (
                  <div className="p-6 text-center text-sm text-[#94A394]">
                    {t.noSearchResults}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Support & Shipping Info Blocks (Desktop XL) */}
          <div className="hidden xl:flex items-center gap-6 shrink-0">
            <a
              href={`tel:${STORE_INFO.phoneRaw}`}
              className="flex items-center gap-2.5 group"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#243424] bg-[#111611] text-[#D9FF00] group-hover:border-[#D9FF00]">
                <PhoneCall className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold text-white">{t.supportLabel}</p>
                <p
                  dir="ltr"
                  className="inline-block text-xs font-bold text-[#D9FF00] tabular-nums"
                >
                  {STORE_INFO.phoneDisplay}
                </p>
              </div>
            </a>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#243424] bg-[#111611] text-[#D9FF00]">
                <Globe className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold text-white">{t.shippingLabel}</p>
                <p className="text-xs font-bold text-[#24D800]">{t.shippingValue}</p>
              </div>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleLocale}
              className="rounded-full border border-[#263626] bg-[#111611] px-2.5 py-1 text-xs font-bold text-[#D9FF00]"
            >
              {locale === "en" ? "AR" : "EN"}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#263626] bg-[#111611] text-white transition hover:border-[#D9FF00]"
              aria-label="Open Mobile Menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="pb-2.5 md:hidden">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center rounded-full border border-[#243424] bg-[#111611] p-1"
          >
            <div className="relative flex-1 min-w-0">
              <AnimatedPlaceholder compact />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={t.searchPrefix}
                className="w-full bg-transparent px-3 py-1 text-xs text-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D9FF00] text-[#070A07]"
              aria-label="Search"
            >
              <Search className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>

        {/* Desktop Bottom Row */}
        <div className="hidden md:flex items-center justify-between gap-4 border-t border-[#1A241A] py-2.5">
          <div className="flex min-w-0 flex-1 items-center gap-3 lg:gap-4">
            {/* All Categories Pill in Lion Volt */}
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileMenuOpen(true);
                } else {
                  setCategoryDrawerOpen(true);
                }
              }}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#D9FF00] px-3.5 py-1.5 text-xs font-black text-[#070A07] shadow-sm transition hover:bg-white"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#070A07] text-[#D9FF00]">
                <Menu className="h-3 w-3" />
              </span>
              <span>{t.allCategories}</span>
            </button>

            <nav className="flex items-center gap-2 lg:gap-3 xl:gap-4 text-xs xl:text-sm font-semibold whitespace-nowrap">
              {NAV_ITEMS.map((item) => {
                const visClass =
                  item.visibility === "xl"
                    ? "hidden xl:inline-flex"
                    : item.visibility === "lg"
                    ? "hidden lg:inline-flex"
                    : "inline-flex";
                const isOpen = hoveredNavId === item.id;

                return (
                  <div
                    key={item.id}
                    className={`relative ${visClass}`}
                    onMouseEnter={() => setHoveredNavId(item.id)}
                    onMouseLeave={() => setHoveredNavId(null)}
                  >
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 transition-colors duration-150 ${
                        isOpen
                          ? "bg-[#1A261A] text-[#D9FF00]"
                          : "text-white/90 hover:bg-[#141D14] hover:text-[#D9FF00]"
                      }`}
                    >
                      <span>{item.label[locale]}</span>
                      <ChevronDown
                        className={`h-3 w-3 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#D9FF00]" : "opacity-70"
                        }`}
                      />
                    </Link>

                    {/* Dark Obsidian Dynamic Submenu Popover */}
                    <div
                      className={`absolute start-0 top-full z-50 pt-2 transition-all duration-200 ease-out ${
                        isOpen
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-1.5 pointer-events-none"
                      }`}
                    >
                      <div className="w-[340px] whitespace-normal rounded-2xl border border-[#243424] bg-[#111611] p-4 text-white shadow-2xl">
                        <p className="mb-3 text-[11px] font-medium leading-relaxed text-[#94A394]">
                          {item.summary[locale]}
                        </p>

                        <div className="space-y-1 border-t border-[#1E2A1E] pt-2.5">
                          {item.subLinks.map((sub) => (
                            <Link
                              key={sub.label.en}
                              href={sub.href}
                              onClick={() => setHoveredNavId(null)}
                              className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-bold text-white/90 transition hover:bg-[#192419] hover:text-[#D9FF00]"
                            >
                              <span>{sub.label[locale]}</span>
                              {sub.badge && (
                                <span className="rounded-full bg-[#D9FF00] px-2 py-0.5 text-[10px] font-black text-[#070A07]">
                                  {sub.badge[locale]}
                                </span>
                              )}
                            </Link>
                          ))}
                        </div>

                        {item.featuredProducts && item.featuredProducts.length > 0 && (
                          <div className="mt-3 border-t border-[#1E2A1E] pt-3">
                            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-[#94A394]">
                              {locale === "ar" ? "منتجات مميزة" : "Featured Preview"}
                            </p>
                            <div className="space-y-2">
                              {item.featuredProducts.map((fp) => (
                                <Link
                                  key={fp.id}
                                  href={`/product/${fp.slug}`}
                                  onClick={() => setHoveredNavId(null)}
                                  className="flex items-center gap-2.5 rounded-xl border border-[#1E2A1E] bg-[#0B100B] p-1.5 transition hover:border-[#D9FF00]"
                                >
                                  <img
                                    src={fp.images[0]}
                                    alt={fp.name[locale]}
                                    className="h-10 w-10 rounded-lg bg-[#161F16] object-contain p-1"
                                  />
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-[11px] font-bold text-white">
                                      {fp.name[locale]}
                                    </p>
                                    <p className="text-[11px] font-extrabold text-[#D9FF00]">
                                      {formatEGP(fp.salePrice ?? fp.price, locale)}
                                    </p>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Right Utility Cluster */}
          <div className="flex shrink-0 items-center gap-2 lg:gap-2.5">
            {/* Language Switcher */}
            <div
              className="relative"
              onMouseEnter={() => setLangOpen(true)}
              onMouseLeave={() => setLangOpen(false)}
            >
              <button
                type="button"
                onClick={toggleLocale}
                className="flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold text-white/90 transition hover:bg-[#141D14] hover:text-[#D9FF00]"
              >
                <span>{locale === "en" ? "English" : "العربية"}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <div
                className={`absolute end-0 top-full z-50 pt-1.5 transition-all duration-200 ${
                  langOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-1 pointer-events-none"
                }`}
              >
                <div className="w-36 rounded-xl border border-[#243424] bg-[#111611] p-1.5 text-xs font-bold text-white shadow-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setLocale("en");
                      setLangOpen(false);
                    }}
                    className={`block w-full rounded-lg px-3 py-2 text-start transition hover:bg-[#192419] ${
                      locale === "en" ? "text-[#D9FF00]" : ""
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLocale("ar");
                      setLangOpen(false);
                    }}
                    className={`block w-full rounded-lg px-3 py-2 text-start transition hover:bg-[#192419] ${
                      locale === "ar" ? "text-[#D9FF00]" : ""
                    }`}
                  >
                    العربية (Arabic)
                  </button>
                </div>
              </div>
            </div>

            {/* Compare */}
            <Link
              href="/compare"
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#243424] bg-[#111611] text-white transition hover:border-[#D9FF00] hover:text-[#D9FF00]"
              title={t.compare}
            >
              <ArrowLeftRight className="h-4 w-4" />
              {compareList.length > 0 && (
                <span className="absolute -top-1 -end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D9FF00] px-1 text-[10px] font-black text-[#070A07]">
                  {compareList.length}
                </span>
              )}
            </Link>

            {/* Account */}
            <button
              type="button"
              onClick={() => setAccountDrawerOpen(true)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#243424] bg-[#111611] text-white transition hover:border-[#D9FF00] hover:text-[#D9FF00]"
              title={t.myAccount}
            >
              <User className="h-4 w-4" />
            </button>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#243424] bg-[#111611] text-white transition hover:border-[#D9FF00] hover:text-[#D9FF00]"
              title={t.wishlist}
            >
              <Heart className="h-4 w-4" />
              <span className="absolute -top-1 -end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D9FF00] px-1 text-[10px] font-black text-[#070A07]">
                {wishlist.length}
              </span>
            </Link>

            {/* Cart */}
            <button
              type="button"
              onClick={openCart}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full pe-1 transition hover:opacity-90"
            >
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#0B7A2F] text-white ring-2 ring-[#D9FF00]/60">
                <ShoppingCart className="h-4 w-4" />
                <span className="absolute -top-1 -end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D9FF00] px-1 text-[10px] font-black text-[#070A07]">
                  {cartCount}
                </span>
              </span>
              <span className="whitespace-nowrap text-xs font-bold text-[#D9FF00]">
                {formatEGP(cartSubtotal, locale)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
