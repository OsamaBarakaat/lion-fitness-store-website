"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeftRight, Heart, ShoppingCart, SlidersHorizontal } from "lucide-react";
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
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#1E2A1E] bg-[#111611] p-2.5 sm:p-3.5 transition-all duration-200 hover:border-[#D9FF00]/70">
      {/* Product Image Box */}
      <div className="relative mb-2.5 aspect-square overflow-hidden rounded-xl bg-[#0B100B]">
        <Link href={`/product/${product.slug}`} className="block h-full w-full p-2.5 sm:p-3">
          <img
            src={product.images[0]}
            alt={product.name[locale]}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Top-Left Discount / Sold Out Badge */}
        {(isSoldOut || product.discountPercent) && (
          <div className="absolute start-2 top-2">
            {isSoldOut ? (
              <span className="rounded-full bg-black/80 px-2 py-0.5 text-[10px] font-extrabold text-white border border-white/20">
                {t.outOfStock}
              </span>
            ) : (
              <span className="rounded-full bg-[#D9FF00] px-2 py-0.5 text-[10px] font-black text-[#070A07]">
                -{product.discountPercent}%
              </span>
            )}
          </div>
        )}

        {/* Top-Right Wishlist & Compare Actions */}
        <div className="absolute end-2 top-2 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? t.removeFromWishlist : t.addToWishlist}
            className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-[#243424] bg-[#0B100B]/90 transition hover:border-[#D9FF00] cursor-pointer ${
              wishlisted ? "text-red-500" : "text-[#94A394] hover:text-[#D9FF00]"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label={t.addToCompare}
            title={t.addToCompare}
            className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border bg-[#0B100B]/90 transition hover:border-[#D9FF00] cursor-pointer ${
              compared
                ? "border-[#D9FF00] text-[#D9FF00]"
                : "border-[#243424] text-[#94A394] hover:text-[#D9FF00]"
            }`}
          >
            <ArrowLeftRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col">
        <Link
          href={`/product/${product.slug}`}
          className="mb-1.5 line-clamp-2 min-h-[2.2rem] text-xs sm:text-sm font-bold leading-snug text-white transition hover:text-[#D9FF00]"
        >
          {product.name[locale]}
        </Link>

        <div className="mb-2.5 flex flex-wrap items-baseline gap-1.5">
          <span className="text-sm sm:text-base font-black text-[#D9FF00]">
            {formatEGP(activePrice, locale)}
          </span>
          {product.salePrice && (
            <span className="text-[11px] text-[#6B7A6B] line-through">
              {formatEGP(product.price, locale)}
            </span>
          )}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-auto">
          {isSoldOut ? (
            <Link
              href={`/product/${product.slug}`}
              className="flex w-full items-center justify-center rounded-xl bg-[#1A221A] py-2 text-[11px] sm:text-xs font-bold text-[#94A394]"
            >
              {t.outOfStock}
            </Link>
          ) : hasMultipleVariants ? (
            <Link
              href={`/product/${product.slug}`}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#243424] bg-[#162216] py-2 text-[11px] sm:text-xs font-extrabold text-white transition group-hover:border-[#D9FF00] group-hover:bg-[#D9FF00] group-hover:text-[#070A07]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#D9FF00] group-hover:text-[#070A07]" />
              <span>{t.selectOptions}</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#243424] bg-[#162216] py-2 text-[11px] sm:text-xs font-extrabold text-white transition group-hover:border-[#D9FF00] group-hover:bg-[#D9FF00] group-hover:text-[#070A07]"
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
