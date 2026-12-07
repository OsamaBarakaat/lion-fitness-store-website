"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ORIGINS, formatEGP } from "@/data/catalog";
import { API_URL, mapApiProduct } from "@/lib/backend";
import { ProductCard } from "./ProductCard";
import { Product, ProductVertical } from "@/types/store";

export function ShopClient() {
  const { locale, t, products: fallbackProducts, categories: CATEGORIES, brands: BRANDS } = useStore();
  const searchParams = useSearchParams();

  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "";
  const initialBrand = searchParams.get("brand") || "";
  const initialVertical = (searchParams.get("vertical") as ProductVertical | "") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedOrigin, setSelectedOrigin] = useState("");
  const [selectedVertical, setSelectedVertical] = useState<ProductVertical | "">(
    initialVertical
  );
  const [maxPrice, setMaxPrice] = useState(12000);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState(12000);
  const [sortBy, setSortBy] = useState<
    "popularity" | "rating" | "latest" | "price-asc" | "price-desc"
  >("popularity");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(12);
  const [gridCols, setGridCols] = useState<1 | 3 | 4>(4);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [brandsOpen, setBrandsOpen] = useState(true);
  const [originOpen, setOriginOpen] = useState(true);

  const [visibleProducts, setVisibleProducts] = useState<Product[]>(fallbackProducts);
  const [totalItems, setTotalItems] = useState(fallbackProducts.length);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "");
    setSelectedBrand(searchParams.get("brand") || "");
    setSelectedVertical((searchParams.get("vertical") as ProductVertical | "") || "");
    setPage(1);
  }, [searchParams]);

  // Reset to page 1 when filters/sort/perPage change
  useEffect(() => {
    setPage(1);
  }, [
    initialQuery,
    appliedMaxPrice,
    selectedVertical,
    selectedBrand,
    selectedOrigin,
    selectedCategory,
    sortBy,
    perPage,
  ]);

  // Server-side Search, Filter, Sort & Pagination via NestJS API
  useEffect(() => {
    let active = true;
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(perPage));
    params.set("sort", sortBy);
    if (appliedMaxPrice < 12000) params.set("maxPrice", String(appliedMaxPrice));
    if (selectedVertical) params.set("vertical", selectedVertical);
    if (selectedCategory) params.set("categorySlug", selectedCategory);
    if (selectedBrand) params.set("brandSlug", selectedBrand);
    if (selectedOrigin) params.set("originCode", selectedOrigin);
    if (initialQuery.trim()) params.set("q", initialQuery.trim());

    setLoading(true);
    fetch(`${API_URL}/products?${params.toString()}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.items)) {
          setVisibleProducts(data.items.map(mapApiProduct));
          setTotalItems(data.total ?? data.items.length);
          setTotalPages(data.totalPages ?? 1);
        }
      })
      .catch(() => {
        // Fallback if backend is unreachable
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [
    page,
    perPage,
    sortBy,
    appliedMaxPrice,
    selectedVertical,
    selectedCategory,
    selectedBrand,
    selectedOrigin,
    initialQuery,
  ]);

  const filteredProducts = { length: totalItems };

  const resetFilters = () => {
    setSelectedCategory("");
    setSelectedBrand("");
    setSelectedOrigin("");
    setSelectedVertical("");
    setMaxPrice(12000);
    setAppliedMaxPrice(12000);
  };

  const SidebarContent = (
    <div className="space-y-5">
      {/* Department Filter */}
      <div className="rounded-2xl border border-[#1E2A1E] bg-[#111611] p-4">
        <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-white">
          {t.productVertical}
        </h3>
        <div className="space-y-1.5">
          {[
            { id: "", label: locale === "ar" ? "الكل" : "All Departments" },
            { id: "supplements", label: locale === "ar" ? "المكملات الغذائية" : "Supplements" },
            { id: "healthy_meals", label: locale === "ar" ? "الوجبات الصحية" : "Healthy Meals" },
            { id: "equipment", label: locale === "ar" ? "المعدات الرياضية" : "Sports Equipment" },
          ].map((v) => (
            <button
              key={v.id || "all"}
              type="button"
              onClick={() => setSelectedVertical(v.id as ProductVertical | "")}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-bold transition ${
                selectedVertical === v.id
                  ? "bg-[#D9FF00] text-[#070A07]"
                  : "bg-[#0B100B] text-white/85 hover:bg-[#172117] hover:text-[#D9FF00]"
              }`}
            >
              <span>{v.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter by Price */}
      <div className="rounded-2xl border border-[#1E2A1E] bg-[#111611] p-4">
        <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-white">
          {t.filterByPrice}
        </h3>
        <input
          type="range"
          min={150}
          max={12000}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#D9FF00]"
        />
        <div className="mt-2 flex items-center justify-between text-xs font-semibold text-[#94A394]">
          <span>{formatEGP(0, locale)}</span>
          <span className="font-extrabold text-[#D9FF00]">
            {formatEGP(maxPrice, locale)}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setAppliedMaxPrice(maxPrice)}
          className="mt-3 w-full rounded-full bg-[#D9FF00] py-2 text-xs font-black text-[#070A07] transition hover:bg-white"
        >
          {t.filterButton}
        </button>
      </div>

      {/* Brands Accordion */}
      <div className="rounded-2xl border border-[#1E2A1E] bg-[#111611] p-4">
        <button
          type="button"
          onClick={() => setBrandsOpen((v) => !v)}
          className="flex w-full items-center justify-between text-xs font-extrabold uppercase tracking-wider text-white"
        >
          <span>{t.brands}</span>
          {brandsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {brandsOpen && (
          <div className="mt-3 max-h-56 space-y-1.5 overflow-y-auto pe-1">
            {BRANDS.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() =>
                  setSelectedBrand((prev) => (prev === brand.slug ? "" : brand.slug))
                }
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition ${
                  selectedBrand === brand.slug
                    ? "bg-[#172217] font-extrabold text-[#D9FF00]"
                    : "text-white/80 hover:bg-[#151D15]"
                }`}
              >
                <span>{brand.name}</span>
                <span className="rounded-full bg-[#0B100B] px-2 py-0.5 text-[10px] font-bold text-[#94A394]">
                  {brand.productCount}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Origin Accordion */}
      <div className="rounded-2xl border border-[#1E2A1E] bg-[#111611] p-4">
        <button
          type="button"
          onClick={() => setOriginOpen((v) => !v)}
          className="flex w-full items-center justify-between text-xs font-extrabold uppercase tracking-wider text-white"
        >
          <span>{t.origin}</span>
          {originOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {originOpen && (
          <div className="mt-3 space-y-1.5">
            {ORIGINS.map((origin) => (
              <button
                key={origin.code}
                type="button"
                onClick={() =>
                  setSelectedOrigin((prev) => (prev === origin.code ? "" : origin.code))
                }
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition ${
                  selectedOrigin === origin.code
                    ? "bg-[#172217] font-extrabold text-[#D9FF00]"
                    : "text-white/80 hover:bg-[#151D15]"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{origin.flag}</span>
                  <span>{origin.name[locale]}</span>
                </span>
                <span className="rounded-full bg-[#0B100B] px-2 py-0.5 text-[10px] font-bold text-[#94A394]">
                  {origin.count}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-6 sm:px-6 lg:px-8">
      {/* Top Horizontal Category Carousel Strip */}
      <div className="mb-6 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        <button
          type="button"
          onClick={resetFilters}
          className={`flex shrink-0 items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-black transition ${
            !selectedCategory && !selectedVertical && !selectedBrand && !selectedOrigin
              ? "border-[#D9FF00] bg-[#D9FF00] text-[#070A07]"
              : "border-[#1E2A1E] bg-[#111611] text-white hover:border-[#D9FF00]"
          }`}
        >
          <span>{t.allProducts}</span>
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() =>
              setSelectedCategory((prev) => (prev === cat.slug ? "" : cat.slug))
            }
            className={`flex shrink-0 items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs font-bold transition ${
              selectedCategory === cat.slug
                ? "border-[#D9FF00] bg-[#D9FF00] text-[#070A07]"
                : "border-[#1E2A1E] bg-[#111611] text-white/90 hover:border-[#D9FF00]"
            }`}
          >
            <img
              src={cat.image}
              alt={cat.name[locale]}
              className="h-7 w-7 rounded-lg bg-[#161F16] object-contain p-0.5"
            />
            <span>{cat.name[locale]}</span>
          </button>
        ))}
      </div>

      {/* Main Split */}
      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className="hidden w-72 shrink-0 lg:block">{SidebarContent}</aside>

        <div className="flex-1">
          {/* Toolbar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1E2A1E] bg-[#111611] px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#D9FF00] px-3.5 py-1.5 text-xs font-black text-[#070A07] lg:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{t.filterButton}</span>
              </button>
              <p className="text-xs font-semibold text-[#94A394]">
                {locale === "ar"
                  ? `عرض ${visibleProducts.length} من ${filteredProducts.length} منتج`
                  : `Showing ${visibleProducts.length} of ${filteredProducts.length} products`}
              </p>
              {(selectedCategory || selectedBrand || selectedOrigin || selectedVertical) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-full bg-[#172217] px-2.5 py-1 text-[11px] font-bold text-[#D9FF00]"
                >
                  <X className="h-3 w-3" />
                  <span>{t.clearSelection}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#94A394]">
                <span className="font-bold text-white">{t.showCount}:</span>
                {[9, 12, 18, 24].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPerPage(num)}
                    className={`rounded-md px-2 py-0.5 font-bold ${
                      perPage === num
                        ? "bg-[#D9FF00] text-[#070A07]"
                        : "text-[#94A394] hover:text-white"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <div className="hidden md:flex items-center gap-1 rounded-lg border border-[#243424] bg-[#0B100B] p-1">
                <button
                  type="button"
                  onClick={() => setGridCols(1)}
                  className={`rounded p-1 ${
                    gridCols === 1 ? "bg-[#D9FF00] text-[#070A07]" : "text-[#94A394]"
                  }`}
                  title="List View"
                >
                  <List className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGridCols(3)}
                  className={`rounded p-1 ${
                    gridCols === 3 ? "bg-[#D9FF00] text-[#070A07]" : "text-[#94A394]"
                  }`}
                  title="3 Columns"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGridCols(4)}
                  className={`rounded p-1 text-xs font-black px-1.5 ${
                    gridCols === 4 ? "bg-[#D9FF00] text-[#070A07]" : "text-[#94A394]"
                  }`}
                  title="4 Columns"
                >
                  4
                </button>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-xl border border-[#243424] bg-[#0B100B] px-3 py-1.5 text-xs font-bold text-white focus:border-[#D9FF00] focus:outline-none"
              >
                <option value="popularity">{t.sortPopularity}</option>
                <option value="rating">{t.sortRating}</option>
                <option value="latest">{t.sortLatest}</option>
                <option value="price-asc">{t.sortPriceAsc}</option>
                <option value="price-desc">{t.sortPriceDesc}</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-80 rounded-3xl border border-[#1E2A1E] bg-[#111611] animate-pulse"
                />
              ))}
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-12 text-center">
              <p className="mb-4 text-sm font-bold text-[#94A394]">{t.noSearchResults}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-full bg-[#D9FF00] px-6 py-2.5 text-xs font-black text-[#070A07]"
              >
                {t.clearSelection}
              </button>
            </div>
          ) : (
            <>
              <div
                className={`grid gap-4 ${
                  gridCols === 1
                    ? "grid-cols-1"
                    : gridCols === 3
                    ? "grid-cols-2 md:grid-cols-3"
                    : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                }`}
              >
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="rounded-full border border-[#243424] bg-[#111611] px-4 py-2 text-xs font-bold text-white hover:border-[#D9FF00] disabled:opacity-40"
                  >
                    {locale === "ar" ? "السابق" : "Prev"}
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                    <button
                      key={pNum}
                      type="button"
                      onClick={() => setPage(pNum)}
                      className={`h-9 w-9 rounded-full text-xs font-black transition ${
                        pNum === page
                          ? "bg-[#D9FF00] text-[#070A07]"
                          : "border border-[#243424] bg-[#111611] text-white hover:border-[#D9FF00]"
                      }`}
                    >
                      {pNum}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="rounded-full border border-[#243424] bg-[#111611] px-4 py-2 text-xs font-bold text-white hover:border-[#D9FF00] disabled:opacity-40"
                  >
                    {locale === "ar" ? "التالي" : "Next"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 h-full w-80 max-w-[85vw] overflow-y-auto border-e border-[#1E2A1E] bg-[#0B0F0B] p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-extrabold text-[#D9FF00]">{t.filterButton}</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-full bg-[#111611] p-1.5 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {SidebarContent}
          </div>
        </div>
      )}
    </div>
  );
}
