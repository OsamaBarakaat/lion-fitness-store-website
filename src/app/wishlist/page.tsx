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
      <div className="mb-6 flex items-center gap-3 border-b border-[#E8E8E8] pb-4">
        <Heart className="h-6 w-6 text-[#0B7A2F]" />
        <h1 className="text-2xl font-extrabold text-[#151515]">
          {t.wishlist} ({items.length})
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-[#E8E8E8] bg-[#F3F8F1] p-12 text-center">
          <p className="mb-4 text-sm font-bold text-[#464646]">
            {locale === "ar"
              ? "قائمة المفضلة فارغة حالياً."
              : "Your wishlist is currently empty."}
          </p>
          <Link
            href="/shop"
            className="inline-block rounded-full bg-[#0B7A2F] px-6 py-2.5 text-xs font-bold text-white"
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
