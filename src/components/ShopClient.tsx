"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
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
import { BRANDS, CATEGORIES, ORIGINS, PRODUCTS, formatEGP } from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import { ProductVertical } from "@/types/store";

export function ShopClient() {
  const { locale, t } = useStore();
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
  const [sortBy, setSortBy] = useState<"popularity" | "rating" | "latest" | "price-asc" | "price-desc">("popularity");
  const [perPage, setPerPage] = useState(12);
  const [gridCols, setGridCols] = useState<1 | 3 | 4>(4);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [brandsOpen, setBrandsOpen] = useState(true);
  const [originOpen, setOriginOpen] = useState(true);

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "");
    setSelectedBrand(searchParams.get("brand") || "");
    setSelectedVertical((searchParams.get("vertical") as ProductVertical | "") || "");
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = initialQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const activePrice = p.salePrice ?? p.price;
      if (activePrice > appliedMaxPrice) return false;
      if (selectedVertical && p.vertical !== selectedVertical) return false;
      if (selectedBrand && p.brandSlug !== selectedBrand) return false;
      if (selectedOrigin && p.originCode !== selectedOrigin) return false;
      if (selectedCategory) {
        if (selectedCategory === "hot-deals") {
          if (!p.isHotDeal) return false;
        } else if (selectedCategory === "bundles") {
          if (!p.isBundle) return false;
        } else if (p.categorySlug !== selectedCategory) {
          return false;
        }
      }
      if (q) {
        const hay = `${p.name.en} ${p.name.ar} ${p.brandName} ${p.categoryName.en} ${p.categoryName.ar} ${p.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (sortBy) {
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      case "price-asc":
        return [...list].sort(
          (a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price)
        );
      case "price-desc":
        return [...list].sort(
          (a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price)
        );
      case "latest":
        return [...list].sort(
          (a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival))
        );
      default:
        return [...list].sort((a, b) => b.reviewCount - a.reviewCount);
    }
  }, [
    initialQuery,
    appliedMaxPrice,
    selectedVertical,
    selectedBrand,
    selectedOrigin,
    selectedCategory,
    sortBy,
  ]);

  const visibleProducts = filteredProducts.slice(0, perPage);

  const resetFilters = () => {
    setSelectedCategory("");
    setSelectedBrand("");
    setSelectedOrigin("");
    setSelectedVertical("");
    setMaxPrice(12000);
    setAppliedMaxPrice(12000);
  };

  const SidebarContent = (
    <div className="space-y-6">
      {/* Department / Vertical Filter */}
      <div className="rounded-2xl border border-[#E8E8E8] bg-white p-4">
        <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#151515]">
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
                  ? "bg-[#0B7A2F] text-white"
                  : "bg-[#F4F4F4] text-[#464646] hover:bg-[#F3F8F1]"
              }`}
            >
              <span>{v.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter by Price */}
      <div className="rounded-2xl border border-[#E8E8E8] bg-white p-4">
        <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[#151515]">
          {t.filterByPrice}
        </h3>
        <input
          type="range"
          min={150}
          max={12000}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#0B7A2F]"
        />
        <div className="mt-2 flex items-center justify-between text-xs font-semibold text-[#464646]">
          <span>{formatEGP(0, locale)}</span>
          <span className="font-extrabold text-[#0B7A2F]">
            {formatEGP(maxPrice, locale)}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setAppliedMaxPrice(maxPrice)}
          className="mt-3 w-full rounded-full bg-[#0B3D1C] py-2 text-xs font-bold text-white transition hover:bg-[#0B7A2F]"
        >
          {t.filterButton}
        </button>
      </div>

      {/* Brands Accordion */}
      <div className="rounded-2xl border border-[#E8E8E8] bg-white p-4">
        <button
          type="button"
          onClick={() => setBrandsOpen((v) => !v)}
          className="flex w-full items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#151515]"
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
                    ? "bg-[#F3F8F1] font-extrabold text-[#0B7A2F]"
                    : "text-[#464646] hover:bg-[#F4F4F4]"
                }`}
              >
                <span>{brand.name}</span>
                <span className="rounded-full bg-[#F4F4F4] px-2 py-0.5 text-[10px] font-bold text-[#888888]">
                  {brand.productCount}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Origin Accordion */}
      <div className="rounded-2xl border border-[#E8E8E8] bg-white p-4">
        <button
          type="button"
          onClick={() => setOriginOpen((v) => !v)}
          className="flex w-full items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#151515]"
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
                    ? "bg-[#F3F8F1] font-extrabold text-[#0B7A2F]"
                    : "text-[#464646] hover:bg-[#F4F4F4]"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{origin.flag}</span>
                  <span>{origin.name[locale]}</span>
                </span>
                <span className="rounded-full bg-[#F4F4F4] px-2 py-0.5 text-[10px] font-bold text-[#888888]">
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
      <div className="mb-6 flex gap-3 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={resetFilters}
          className={`flex shrink-0 items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-extrabold transition ${
            !selectedCategory && !selectedVertical && !selectedBrand && !selectedOrigin
              ? "border-[#0B7A2F] bg-[#0B3D1C] text-white"
              : "border-[#E8E8E8] bg-white text-[#151515] hover:border-[#0B7A2F]"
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
                ? "border-[#0B7A2F] bg-[#0B7A2F] text-white"
                : "border-[#E8E8E8] bg-[#F3F8F1] text-[#151515] hover:border-[#0B7A2F]"
            }`}
          >
            <img
              src={cat.image}
              alt={cat.name[locale]}
              className="h-7 w-7 rounded-lg bg-white object-contain p-0.5"
            />
            <span>{cat.name[locale]}</span>
          </button>
        ))}
      </div>

      {/* Main Split: Sidebar Filters + Product Grid */}
      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className="hidden w-72 shrink-0 lg:block">{SidebarContent}</aside>

        <div className="flex-1">
          {/* Toolbar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8E8E8] bg-white px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0B3D1C] px-3.5 py-1.5 text-xs font-bold text-white lg:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{t.filterButton}</span>
              </button>
              <p className="text-xs font-semibold text-[#888888]">
                {locale === "ar"
                  ? `عرض ${visibleProducts.length} من ${filteredProducts.length} منتج`
                  : `Showing ${visibleProducts.length} of ${filteredProducts.length} products`}
              </p>
              {(selectedCategory || selectedBrand || selectedOrigin || selectedVertical) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-full bg-[#F3F8F1] px-2.5 py-1 text-[11px] font-bold text-[#0B7A2F]"
                >
                  <X className="h-3 w-3" />
                  <span>{t.clearSelection}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Show Count */}
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#464646]">
                <span className="font-bold">{t.showCount}:</span>
                {[9, 12, 18, 24].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPerPage(num)}
                    className={`rounded-md px-2 py-0.5 font-bold ${
                      perPage === num
                        ? "bg-[#0B7A2F] text-white"
                        : "text-[#888888] hover:text-[#151515]"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              {/* View Mode Toggles */}
              <div className="hidden md:flex items-center gap-1 rounded-lg border border-[#E8E8E8] p-1">
                <button
                  type="button"
                  onClick={() => setGridCols(1)}
                  className={`rounded p-1 ${
                    gridCols === 1 ? "bg-[#0B7A2F] text-white" : "text-[#888888]"
                  }`}
                  title="List View"
                >
                  <List className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGridCols(3)}
                  className={`rounded p-1 ${
                    gridCols === 3 ? "bg-[#0B7A2F] text-white" : "text-[#888888]"
                  }`}
                  title="3 Columns"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGridCols(4)}
                  className={`rounded p-1 text-xs font-black px-1.5 ${
                    gridCols === 4 ? "bg-[#0B7A2F] text-white" : "text-[#888888]"
                  }`}
                  title="4 Columns"
                >
                  4
                </button>
              </div>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-xl border border-[#E8E8E8] bg-[#F4F4F4] px-3 py-1.5 text-xs font-bold text-[#151515] focus:border-[#0B7A2F] focus:outline-none"
              >
                <option value="popularity">{t.sortPopularity}</option>
                <option value="rating">{t.sortRating}</option>
                <option value="latest">{t.sortLatest}</option>
                <option value="price-asc">{t.sortPriceAsc}</option>
                <option value="price-desc">{t.sortPriceDesc}</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {visibleProducts.length === 0 ? (
            <div className="rounded-3xl border border-[#E8E8E8] bg-[#F3F8F1] p-12 text-center">
              <p className="mb-4 text-sm font-bold text-[#464646]">{t.noSearchResults}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-full bg-[#0B7A2F] px-6 py-2.5 text-xs font-bold text-white"
              >
                {t.clearSelection}
              </button>
            </div>
          ) : (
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
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 h-full w-80 max-w-[85vw] overflow-y-auto bg-[#F4F4F4] p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-extrabold text-[#0B3D1C]">{t.filterButton}</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-full bg-white p-1.5 text-[#151515]"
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
