"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/data/catalog";
import { FREE_SHIPPING_THRESHOLD } from "@/data/stores";
import { API_URL } from "@/lib/backend";
import { ProductCard } from "@/components/ProductCard";

export default function CartPage() {
  const { locale, t, cart, cartSubtotal, updateCartQty, removeFromCart, products: PRODUCTS, siteSettings } = useStore();
  const freeThreshold = siteSettings.freeShippingThreshold ?? FREE_SHIPPING_THRESHOLD;
  const [coupon, setCoupon] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const [couponError, setCouponError] = useState(false);
  const [couponLoading, setCouponLoading] = useState(false);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = coupon.trim().toUpperCase();
    if (!code) return;
    setCouponLoading(true);
    setCouponError(false);
    try {
      const res = await fetch(`${API_URL}/coupons/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, subtotal: cartSubtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setDiscountAmount(0);
        setCouponError(true);
        localStorage.removeItem("lf_applied_coupon");
        setCouponMsg(
          data?.message ||
            (locale === "ar" ? "كود غير صالح أو منتهي الصلاحية" : "Invalid or expired coupon")
        );
      } else {
        setDiscountAmount(data.discountAmount);
        setCouponError(false);
        localStorage.setItem(
          "lf_applied_coupon",
          JSON.stringify({ code: data.coupon.code, discountAmount: data.discountAmount })
        );
        setCouponMsg(
          locale === "ar"
            ? `تم تطبيق الكوبون ${data.coupon.code} — خصم ${formatEGP(data.discountAmount, locale)}`
            : `Coupon ${data.coupon.code} applied — saved ${formatEGP(data.discountAmount, locale)}`
        );
      }
    } catch {
      setCouponError(true);
      setCouponMsg(
        locale === "ar" ? "تعذر الاتصال بالسيرفر للتحقق من الكوبون" : "Could not validate coupon"
      );
    } finally {
      setCouponLoading(false);
    }
  };

  const totalAfterDiscount = Math.max(0, cartSubtotal - discountAmount);
  const crossSell = PRODUCTS.slice(0, 4);

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-extrabold uppercase">
        <span className="rounded-full bg-[#D9FF00] px-4 py-1.5 text-[#070A07]">
          1. {t.shoppingCart}
        </span>
        <span className="text-[#94A394]">→</span>
        <Link href="/checkout" className="text-[#94A394] hover:text-[#D9FF00]">
          2. {t.checkout}
        </Link>
        <span className="text-[#94A394]">→</span>
        <span className="text-[#94A394]">3. {t.orderComplete}</span>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-12 text-center">
          <ShoppingBag className="mx-auto mb-3 h-12 w-12 text-[#D9FF00]" />
          <p className="mb-5 text-base font-bold text-[#94A394]">{t.emptyCart}</p>
          <Link
            href="/shop"
            className="inline-block rounded-full bg-[#D9FF00] px-7 py-3 text-sm font-black text-[#070A07] transition hover:bg-white"
          >
            {t.continueShopping}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-[#1E2A1E] bg-[#111611]">
              <div className="divide-y divide-[#1E2A1E]">
                {cart.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId ?? "default"}`}
                    className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5"
                  >
                    <div className="flex items-center gap-4 min-w-[220px] flex-1">
                      <img
                        src={item.image}
                        alt={item.name[locale]}
                        className="h-20 w-20 rounded-xl bg-[#161F16] object-contain p-1.5"
                      />
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          className="text-sm font-extrabold text-white hover:text-[#D9FF00]"
                        >
                          {item.name[locale]}
                        </Link>
                        {item.variantLabel && (
                          <p className="text-xs text-[#94A394]">{item.variantLabel[locale]}</p>
                        )}
                        <p className="mt-1 text-xs font-bold text-[#D9FF00]">
                          {formatEGP(item.unitPrice, locale)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-full border border-[#243424] bg-[#0B100B]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(item.productId, item.variantId, item.quantity - 1)
                          }
                          className="p-2 text-[#94A394] hover:text-[#D9FF00]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-xs font-extrabold text-white">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQty(item.productId, item.variantId, item.quantity + 1)
                          }
                          className="p-2 text-[#94A394] hover:text-[#D9FF00]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="w-28 text-end text-sm font-black text-[#D9FF00]">
                        {formatEGP(item.unitPrice * item.quantity, locale)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variantId)}
                        className="text-[#94A394] hover:text-red-400"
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
              className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#1E2A1E] bg-[#111611] p-4"
            >
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder={t.couponPlaceholder}
                className="flex-1 min-w-[200px] rounded-full border border-[#243424] bg-[#0B100B] px-4 py-2 text-xs text-white focus:border-[#D9FF00] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#D9FF00] px-5 py-2 text-xs font-black text-[#070A07] transition hover:bg-white"
              >
                {t.applyCoupon}
              </button>
              {couponMsg && (
                <span className="text-xs font-bold text-[#D9FF00]">{couponMsg}</span>
              )}
            </form>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-white">
                {locale === "ar" ? "ملخص السلة" : "Cart Totals"}
              </h2>
              <div className="space-y-2 border-b border-[#1E2A1E] pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#94A394]">{t.subtotal}</span>
                  <span className="font-bold text-white">
                    {formatEGP(cartSubtotal, locale)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#D9FF00]">
                    <span>{locale === "ar" ? "الخصم" : "Discount"}</span>
                    <span className="font-bold">-{formatEGP(discountAmount, locale)}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#94A394]">
                  <span>{t.shippingLabel}</span>
                  <span>
                    {cartSubtotal >= freeThreshold
                      ? locale === "ar"
                        ? "مجاني"
                        : "FREE"
                      : locale === "ar"
                      ? "يُحسب عند الدفع"
                      : "Calculated at checkout"}
                  </span>
                </div>
              </div>
              <div className="flex justify-between text-lg font-black text-[#D9FF00]">
                <span className="text-white">{locale === "ar" ? "الإجمالي" : "Total"}</span>
                <span>{formatEGP(totalAfterDiscount, locale)}</span>
              </div>
              <Link
                href="/checkout"
                className="block w-full rounded-full bg-[#D9FF00] py-3.5 text-center text-sm font-black text-[#070A07] shadow-md transition hover:bg-white"
              >
                {t.checkout}
              </Link>
            </div>
          </div>
        </div>
      )}

      <section className="mt-14">
        <h2 className="mb-5 text-xl font-black text-white">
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
