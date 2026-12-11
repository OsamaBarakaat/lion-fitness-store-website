"use client";

import React from "react";
import Link from "next/link";
import { Heart, LogIn } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const {
    locale,
    t,
    authUser,
    authLoading,
    setAccountDrawerOpen,
    products,
    wishlist,
    wishlistProducts,
    wishlistLoading,
  } = useStore();

  const items =
    wishlistProducts.length > 0
      ? wishlistProducts
      : products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center gap-3 border-b border-[#1E2A1E] pb-4">
        <Heart className="h-6 w-6 text-[#D9FF00]" />
        <h1 className="text-2xl font-black text-white">
          {t.wishlist} ({authUser ? items.length : 0})
        </h1>
      </div>

      {!authLoading && !authUser ? (
        <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-12 text-center">
          <p className="mb-4 text-sm font-bold text-[#94A394]">
            {locale === "ar"
              ? "يرجى تسجيل الدخول لعرض قائمة المفضلة الخاصة بك وحفظ المنتجات."
              : "Please sign in to view your saved favorites and add products."}
          </p>
          <button
            type="button"
            onClick={() => setAccountDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#D9FF00] px-6 py-2.5 text-xs font-black text-[#070A07] transition hover:bg-white cursor-pointer"
          >
            <LogIn className="h-4 w-4" />
            <span>{locale === "ar" ? "تسجيل الدخول" : "Sign in"}</span>
          </button>
        </div>
      ) : wishlistLoading && items.length === 0 ? (
        <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-12 text-center text-sm font-bold text-[#94A394]">
          {locale === "ar" ? "جاري تحميل المفضلة..." : "Loading your favorites..."}
        </div>
      ) : items.length === 0 ? (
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
