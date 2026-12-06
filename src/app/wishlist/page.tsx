"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { locale, t, wishlist } = useStore();
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center gap-3 border-b border-[#1E2A1E] pb-4">
        <Heart className="h-6 w-6 text-[#D9FF00]" />
        <h1 className="text-2xl font-black text-white">
          {t.wishlist} ({items.length})
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-12 text-center">
          <p className="mb-4 text-sm font-bold text-[#94A394]">
            {locale === "ar"
              ? "قائمة المفضلة فارغة حالياً."
              : "Your wishlist is currently empty."}
          </p>
          <Link
            href="/shop"
            className="inline-block rounded-full bg-[#D9FF00] px-6 py-2.5 text-xs font-black text-[#070A07]"
          >
            {t.continueShopping}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
