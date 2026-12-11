"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeftRight, Heart, ShoppingCart, Star, SlidersHorizontal, Tag } from "lucide-react";
import { Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/data/catalog";

export function ProductCard({ product }: { product: Product }) {
  const {
    locale,
    t,
    addToCart,
    toggleWishlist,
    isWishlisted,
    toggleCompare,
    isCompared,
  } = useStore();
  const wishlisted = isWishlisted(product.id);
  const compared = isCompared(product.id);
  const activePrice = product.salePrice ?? product.price;
  const hasMultipleVariants = product.variants.length > 1;
  const isSoldOut = product.stock <= 0;

  const verticalBadge =
    product.vertical === "healthy_meals"
      ? locale === "ar"
        ? "وجبة طازجة"
        : "FIT KITCHEN"
      : product.vertical === "equipment"
      ? locale === "ar"
        ? "معدات برو"
        : "PRO GEAR"
      : null;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isSoldOut || hasMultipleVariants) return;
    const defaultVariant = product.variants[0];
    addToCart({
      productId: product.id,
      variantId: defaultVariant?.id,
      slug: product.slug,
      name: product.name,
      variantLabel: defaultVariant?.label,
      image: product.images[0],
      unitPrice: defaultVariant?.salePrice ?? defaultVariant?.price ?? activePrice,
      originalPrice: defaultVariant?.price ?? product.price,
      quantity: 1,
      vertical: product.vertical,
    });
  };

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#1E2A1E] bg-[#111611] p-3.5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#D9FF00]/80 hover:shadow-[0_14px_32px_-10px_rgba(217,255,0,0.18)]">
      {/* Subtle Top Volt Accent Line on Hover */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#24D800] via-[#D9FF00] to-[#0B7A2F] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Dark Emerald Spotlight Image Box */}
      <div className="relative mb-3 aspect-square overflow-hidden rounded-xl bg-[radial-gradient(circle_at_center,_#1E2E1E_0%,_#0B100B_80%)]">
        <Link href={`/product/${product.slug}`} className="block h-full w-full p-3">
          <img
            src={product.images[0]}
            alt={product.name[locale]}
            className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Top-Left Discount / Bundle / Sold Out Badges */}
        <div className="absolute start-2 top-2 flex flex-col gap-1">
          {isSoldOut ? (
            <span className="rounded-full bg-black/80 px-2.5 py-0.5 text-[11px] font-extrabold text-white border border-white/20">
              {t.outOfStock}
            </span>
          ) : product.discountPercent ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D9FF00] px-2.5 py-0.5 text-[11px] font-black text-[#070A07] shadow-sm">
              <Tag className="h-3 w-3" />
              -{product.discountPercent}%
            </span>
          ) : null}
          {product.bundleBadge && (
            <span className="rounded-full bg-[#070A07] px-2.5 py-0.5 text-[10px] font-extrabold text-[#D9FF00] border border-[#D9FF00]/40">
              {product.bundleBadge[locale]}
            </span>
          )}
          {verticalBadge && !product.bundleBadge && (
            <span className="rounded-full bg-[#0B3D1C] px-2.5 py-0.5 text-[10px] font-extrabold text-[#D9FF00] shadow-sm">
              {verticalBadge}
            </span>
          )}
        </div>

        {/* Top-Right Wishlist & Compare Actions */}
        <div className="absolute end-2 top-2 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? t.removeFromWishlist : t.addToWishlist}
            className={`flex h-8 w-8 items-center justify-center rounded-full border border-[#243424] bg-[#0B100B]/90 shadow-sm transition hover:scale-110 hover:border-[#D9FF00] cursor-pointer ${
              wishlisted ? "text-red-500" : "text-[#94A394] hover:text-[#D9FF00]"
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label={t.addToCompare}
            title={t.addToCompare}
            className={`flex h-8 w-8 items-center justify-center rounded-full border bg-[#0B100B]/90 shadow-sm transition hover:scale-110 hover:border-[#D9FF00] cursor-pointer ${
              compared
                ? "border-[#D9FF00] text-[#D9FF00]"
                : "border-[#243424] text-[#94A394] hover:text-[#D9FF00]"
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col">
        <div className="mb-1 flex items-start justify-between gap-2">
          <Link
            href={`/product/${product.slug}`}
            className="line-clamp-2 min-h-[2.4rem] text-xs sm:text-sm font-bold leading-snug text-white transition hover:text-[#D9FF00]"
          >
            {product.name[locale]}
          </Link>
          {product.rating > 0 && (
            <div className="flex shrink-0 items-center gap-0.5 pt-0.5 text-xs font-bold text-white">
              <span>{product.rating.toFixed(1)}</span>
              <Star className="h-3.5 w-3.5 fill-[#D9FF00] text-[#D9FF00]" />
            </div>
          )}
        </div>

        <Link
          href={`/shop?brand=${product.brandSlug}`}
          className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#94A394] hover:text-[#D9FF00]"
        >
          {product.brandName}
        </Link>

        <div className="mb-3 flex flex-wrap items-baseline gap-2">
          {product.salePrice && (
            <span className="text-xs text-[#6B7A6B] line-through">
              {formatEGP(product.price, locale)}
            </span>
          )}
          <span className="text-sm sm:text-base font-black text-[#D9FF00]">
            {formatEGP(activePrice, locale)}
          </span>
        </div>

        {/* Always-visible full-width bottom CTA button */}
        <div className="mt-auto">
          {isSoldOut ? (
            <Link
              href={`/product/${product.slug}`}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#1A221A] py-2.5 text-xs font-bold text-[#94A394]"
            >
              {t.outOfStock}
            </Link>
          ) : hasMultipleVariants ? (
            <Link
              href={`/product/${product.slug}`}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#243424] bg-[#162216] py-2.5 text-xs font-extrabold text-white transition-all duration-200 group-hover:border-[#D9FF00] group-hover:bg-[#D9FF00] group-hover:text-[#070A07]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#D9FF00] group-hover:text-[#070A07]" />
              <span>{t.selectOptions}</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#243424] bg-[#162216] py-2.5 text-xs font-extrabold text-white transition-all duration-200 group-hover:border-[#D9FF00] group-hover:bg-[#D9FF00] group-hover:text-[#070A07]"
            >
              <ShoppingCart className="h-3.5 w-3.5 text-[#D9FF00] group-hover:text-[#070A07]" />
              <span>{t.addToCart}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
