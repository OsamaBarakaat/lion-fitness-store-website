"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, formatEGP } from "@/data/catalog";
import { FREE_SHIPPING_THRESHOLD } from "@/data/stores";
import { ProductCard } from "@/components/ProductCard";

export default function CartPage() {
  const { locale, t, cart, cartSubtotal, updateCartQty, removeFromCart } = useStore();
  const [coupon, setCoupon] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = coupon.trim().toUpperCase();
    if (code === "LION10") {
      setDiscountRate(0.1);
      setCouponMsg(locale === "ar" ? "تم تطبيق خصم 10%" : "10% discount applied!");
    } else if (code === "GREEN20") {
      setDiscountRate(0.2);
      setCouponMsg(locale === "ar" ? "تم تطبيق خصم 20%" : "20% discount applied!");
    } else {
      setDiscountRate(0);
      setCouponMsg(locale === "ar" ? "كود غير صالح (جرب LION10)" : "Invalid code (try LION10)");
    }
  };

  const discountAmount = cartSubtotal * discountRate;
  const totalAfterDiscount = Math.max(0, cartSubtotal - discountAmount);
  const crossSell = PRODUCTS.slice(0, 4);

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-8 sm:px-6 lg:px-8">
      {/* 3-Step Progress Bar (matching mfsupps.com/cart/) */}
      <div className="mb-8 flex items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-extrabold uppercase">
        <span className="rounded-full bg-[#0B7A2F] px-4 py-1.5 text-white">
          1. {t.shoppingCart}
        </span>
        <span className="text-[#888888]">→</span>
        <Link href="/checkout" className="text-[#888888] hover:text-[#0B7A2F]">
          2. {t.checkout}
        </Link>
        <span className="text-[#888888]">→</span>
        <span className="text-[#888888]">3. {t.orderComplete}</span>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl border border-[#E8E8E8] bg-[#F3F8F1] p-12 text-center">
          <ShoppingBag className="mx-auto mb-3 h-12 w-12 text-[#0B7A2F]" />
          <p className="mb-5 text-base font-bold text-[#464646]">{t.emptyCart}</p>
          <Link
            href="/shop"
            className="inline-block rounded-full bg-[#0B7A2F] px-7 py-3 text-sm font-extrabold text-white transition hover:bg-[#0B3D1C]"
          >
            {t.continueShopping}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-[#E8E8E8] bg-white">
              <div className="divide-y divide-[#F4F4F4]">
                {cart.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId ?? "default"}`}
                    className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5"
                  >
                    <div className="flex items-center gap-4 min-w-[220px] flex-1">
                      <img
                        src={item.image}
                        alt={item.name[locale]}
                        className="h-20 w-20 rounded-xl bg-[#F3F8F1] object-contain p-1.5"
                      />
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          className="text-sm font-extrabold text-[#151515] hover:text-[#0B7A2F]"
                        >
                          {item.name[locale]}
                        </Link>
                        {item.variantLabel && (
                          <p className="text-xs text-[#888888]">{item.variantLabel[locale]}</p>
                        )}
                        <p className="mt-1 text-xs font-bold text-[#0B7A2F]">
                          {formatEGP(item.unitPrice, locale)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-full border border-[#E8E8E8] bg-[#F4F4F4]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(item.productId, item.variantId, item.quantity - 1)
                          }
                          className="p-2 hover:text-[#0B7A2F]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-xs font-extrabold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(item.productId, item.variantId, item.quantity + 1)
                          }
                          className="p-2 hover:text-[#0B7A2F]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="w-28 text-end text-sm font-black text-[#151515]">
                        {formatEGP(item.unitPrice * item.quantity, locale)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variantId)}
                        className="text-[#888888] hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleApplyCoupon}
              className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#E8E8E8] bg-white p-4"
            >
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder={t.couponPlaceholder}
                className="flex-1 min-w-[200px] rounded-full border border-[#E8E8E8] px-4 py-2 text-xs focus:border-[#0B7A2F] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#0B3D1C] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#0B7A2F]"
              >
                {t.applyCoupon}
              </button>
              {couponMsg && (
                <span className="text-xs font-bold text-[#0B7A2F]">{couponMsg}</span>
              )}
            </form>
          </div>

          {/* Summary Box */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-[#E8E8E8] bg-[#F3F8F1] p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-[#0B3D1C]">
                {locale === "ar" ? "ملخص السلة" : "Cart Totals"}
              </h2>
              <div className="space-y-2 border-b border-[#E8E8E8] pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#464646]">{t.subtotal}</span>
                  <span className="font-bold text-[#151515]">
                    {formatEGP(cartSubtotal, locale)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#0B7A2F]">
                    <span>{locale === "ar" ? "الخصم" : "Discount"}</span>
                    <span className="font-bold">-{formatEGP(discountAmount, locale)}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#888888]">
                  <span>{t.shippingLabel}</span>
                  <span>
                    {cartSubtotal >= FREE_SHIPPING_THRESHOLD
                      ? locale === "ar"
                        ? "مجاني"
                        : "FREE"
                      : locale === "ar"
                      ? "يُحسب عند الدفع"
                      : "Calculated at checkout"}
                  </span>
                </div>
              </div>
              <div className="flex justify-between text-lg font-black text-[#0B3D1C]">
                <span>{locale === "ar" ? "الإجمالي" : "Total"}</span>
                <span>{formatEGP(totalAfterDiscount, locale)}</span>
              </div>
              <Link
                href="/checkout"
                className="block w-full rounded-full bg-[#0B7A2F] py-3.5 text-center text-sm font-extrabold text-white shadow-md transition hover:bg-[#0B3D1C]"
              >
                {t.checkout}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Cross-sell Section */}
      <section className="mt-14">
        <h2 className="mb-5 text-xl font-extrabold text-[#151515]">
          {t.youMayBeInterested}
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {crossSell.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
