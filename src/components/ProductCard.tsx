"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingCart, Star, SlidersHorizontal, Tag } from "lucide-react";
import { Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/data/catalog";

export function ProductCard({ product }: { product: Product }) {
  const { locale, t, addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);
  const activePrice = product.salePrice ?? product.price;
  const hasMultipleVariants = product.variants.length > 1;
  const isSoldOut = product.stock <= 0;

  const verticalBadge =
    product.vertical === "healthy_meals"
      ? locale === "ar"
        ? "وجبة طازجة"
        : "FRESH MEAL"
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
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8E8E8] bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0B7A2F]/50 hover:shadow-xl">
      {/* Image Box */}
      <div className="relative mb-3 aspect-square overflow-hidden rounded-xl bg-[#F8FAF7]">
        <Link href={`/product/${product.slug}`} className="block h-full w-full p-3">
          <img
            src={product.images[0]}
            alt={product.name[locale]}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Top-Left Discount / Bundle / Sold Out Badges */}
        <div className="absolute start-2 top-2 flex flex-col gap-1">
          {isSoldOut ? (
            <span className="rounded-full bg-[#151515] px-2.5 py-0.5 text-[11px] font-extrabold text-white">
              {t.outOfStock}
            </span>
          ) : product.discountPercent ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#24D800] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0B3D1C] shadow-sm">
              <Tag className="h-3 w-3" />
              -{product.discountPercent}%
            </span>
          ) : null}
          {product.bundleBadge && (
            <span className="rounded-full bg-[#0B3D1C] px-2.5 py-0.5 text-[10px] font-extrabold text-[#24D800]">
              {product.bundleBadge[locale]}
            </span>
          )}
          {verticalBadge && !product.bundleBadge && (
            <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B3D1C] shadow-sm">
              {verticalBadge}
            </span>
          )}
        </div>

        {/* Top-Right Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? t.removeFromWishlist : t.addToWishlist}
          className={`absolute end-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition ${
            wishlisted ? "text-red-500" : "text-[#888888] hover:text-[#0B7A2F]"
          }`}
        >
          <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col">
        <div className="mb-1 flex items-start justify-between gap-2">
          <Link
            href={`/product/${product.slug}`}
            className="line-clamp-2 min-h-[2.4rem] text-xs sm:text-sm font-bold leading-snug text-[#151515] transition hover:text-[#0B7A2F]"
          >
            {product.name[locale]}
          </Link>
          {product.rating > 0 && (
            <div className="flex shrink-0 items-center gap-0.5 pt-0.5 text-xs font-bold text-[#151515]">
              <span>{product.rating.toFixed(1)}</span>
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            </div>
          )}
        </div>

        <Link
          href={`/shop?brand=${product.brandSlug}`}
          className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#888888] hover:text-[#0B7A2F]"
        >
          {product.brandName}
        </Link>

        <div className="mb-3 flex flex-wrap items-baseline gap-2">
          {product.salePrice && (
            <span className="text-xs text-[#888888] line-through">
              {formatEGP(product.price, locale)}
            </span>
          )}
          <span className="text-sm sm:text-base font-extrabold text-[#0B7A2F]">
            {formatEGP(activePrice, locale)}
          </span>
        </div>

        {/* Always-visible full-width bottom CTA button matching mfsupps.com */}
        <div className="mt-auto">
          {isSoldOut ? (
            <Link
              href={`/product/${product.slug}`}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#151515] py-2.5 text-xs font-bold text-white transition hover:bg-[#333333]"
            >
              {t.outOfStock}
            </Link>
          ) : hasMultipleVariants ? (
            <Link
              href={`/product/${product.slug}`}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0B3D1C] py-2.5 text-xs font-bold text-white transition hover:bg-[#0B7A2F]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#24D800]" />
              <span>{t.selectOptions}</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0B3D1C] py-2.5 text-xs font-bold text-white transition hover:bg-[#0B7A2F]"
            >
              <ShoppingCart className="h-3.5 w-3.5 opacity-90" />
              <span>{t.addToCart}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
