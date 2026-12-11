"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  TicketPercent,
  Truck,
  Upload,
  Wallet,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/data/catalog";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_ZONES, STORE_INFO } from "@/data/stores";

export default function CheckoutPage() {
  const { locale, t, cart, cartSubtotal, clearCart, authUser, siteSettings } = useStore();
  const shippingZones =
    siteSettings.shippingZones && siteSettings.shippingZones.length > 0
      ? siteSettings.shippingZones
      : SHIPPING_ZONES;
  const freeThreshold =
    siteSettings.freeShippingThreshold ?? FREE_SHIPPING_THRESHOLD;
  const [zoneId, setZoneId] = useState("cairo-giza");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "wallet">("cod");
  const [orderId, setOrderId] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [screenshotError, setScreenshotError] = useState<string | null>(null);

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountAmount: number;
  } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);

  useEffect(() => {
    if (authUser) {
      if (!fullName && authUser.fullName) setFullName(authUser.fullName);
      if (!phone && authUser.phone) setPhone(authUser.phone.replace(/\D/g, ""));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authUser]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lf_applied_coupon");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.code && typeof parsed?.discountAmount === "number") {
          setAppliedCoupon(parsed);
          setCouponInput(parsed.code);
        }
      }
    } catch {}
  }, []);

  useEffect(() => {
    return () => {
      if (screenshotPreview) URL.revokeObjectURL(screenshotPreview);
    };
  }, [screenshotPreview]);

  const zone = shippingZones.find((z) => z.id === zoneId) ?? shippingZones[1] ?? shippingZones[0];
  const baseShippingFee = cartSubtotal >= freeThreshold ? 0 : zone.fee;
  const shippingFee =
    paymentMethod === "wallet"
      ? Math.round(baseShippingFee * 0.5)
      : baseShippingFee;
  const couponDiscount = appliedCoupon?.discountAmount ?? 0;
  const grandTotal = Math.max(0, cartSubtotal - couponDiscount) + shippingFee;

  const handleApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    setCouponError(null);
    setCouponLoading(true);
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
    try {
      const res = await fetch(`${apiBase}/coupons/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, subtotal: cartSubtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAppliedCoupon(null);
        setCouponError(
          data?.message ||
            (locale === "ar" ? "كوبون غير صالح أو منتهي الصلاحية" : "Invalid or expired coupon")
        );
      } else {
        setAppliedCoupon({
          code: data.coupon.code,
          discountAmount: data.discountAmount,
        });
        setCouponError(null);
      }
    } catch {
      setCouponError(
        locale === "ar" ? "تعذر التحقق من الكوبون" : "Failed to validate coupon"
      );
    } finally {
      setCouponLoading(false);
    }
  };

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (screenshotPreview) URL.revokeObjectURL(screenshotPreview);
    setScreenshotFile(file);
    setScreenshotPreview(URL.createObjectURL(file));
    setScreenshotError(null);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === "wallet" && !screenshotFile) {
      setScreenshotError(
        locale === "ar"
          ? "يرجى إرفاق صورة (سكرين شوت) التحويل أولاً"
          : "Please upload your transfer screenshot first"
      );
      return;
    }

    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
    let generated = `LF-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      let screenshotNote = "";
      if (paymentMethod === "wallet" && screenshotFile) {
        const fd = new FormData();
        fd.append("file", screenshotFile);
        const upRes = await fetch(`${apiBase}/upload`, {
          method: "POST",
          body: fd,
        }).catch(() => null);
        if (upRes?.ok) {
          const upData = await upRes.json();
          screenshotNote = ` | Transfer Screenshot: ${upData.url}`;
        }
      }

      const orderRes = await fetch(`${apiBase}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: authUser?.id,
          customerEmail: authUser?.email,
          customerName: fullName,
          customerPhone: phone,
          shippingZoneId: zoneId,
          address,
          city: zone.name.en,
          notes: `${notes}${screenshotNote}`.trim() || undefined,
          subtotal: cartSubtotal,
          shippingFee,
          couponCode: appliedCoupon?.code,
          discountAmount: couponDiscount,
          total: grandTotal,
          paymentMethod: paymentMethod === "wallet" ? "E_WALLET" : "COD",
          items: cart.map((item) => ({
            productName: item.name.en,
            variantLabel: item.variantLabel?.en,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.unitPrice * item.quantity,
          })),
        }),
      });
      if (orderRes.ok) {
        const created = await orderRes.json();
        if (created?.orderNumber) generated = created.orderNumber;
      }
    } catch {
      // Fallback gracefully if backend offline
    }

    localStorage.removeItem("lf_applied_coupon");
    setOrderId(generated);
    clearCart();
  };

  if (orderId) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="mb-8 flex items-center justify-center gap-3 text-xs sm:text-sm font-extrabold uppercase">
          <span className="text-[#D9FF00]">1. {t.shoppingCart}</span>
          <span className="text-[#94A394]">→</span>
          <span className="text-[#D9FF00]">2. {t.checkout}</span>
          <span className="text-[#94A394]">→</span>
          <span className="rounded-full bg-[#D9FF00] px-4 py-1.5 text-[#070A07]">
            3. {t.orderComplete}
          </span>
        </div>

        <div className="rounded-3xl border border-[#243424] bg-[#111611] p-8 text-center shadow-xl">
          <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-[#D9FF00]" />
          <h1 className="text-2xl font-black text-white">
            {locale === "ar" ? "تم استلام طلبك بنجاح!" : "Thank you! Order Confirmed"}
          </h1>
          <p className="mt-2 text-sm text-[#94A394]">
            {locale === "ar"
              ? `رقم الطلب الخاص بك هو ${orderId}. سيتواصل معك فريق التوصيل قريباً.`
              : `Your order reference is ${orderId}. Our dispatch team will contact you shortly.`}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href={`/account?track=${encodeURIComponent(orderId)}`}
              className="rounded-full bg-[#D9FF00] px-7 py-3 text-sm font-black text-[#070A07] transition hover:bg-white"
            >
              {locale === "ar" ? "تتبع حالة الطلب" : "Track Order"}
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-[#243424] bg-[#0B100B] px-7 py-3 text-sm font-black text-white transition hover:border-[#D9FF00]"
            >
              {t.continueShopping}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-extrabold uppercase">
        <Link href="/cart" className="text-[#D9FF00]">
          1. {t.shoppingCart}
        </Link>
        <span className="text-[#94A394]">→</span>
        <span className="rounded-full bg-[#D9FF00] px-4 py-1.5 text-[#070A07]">
          2. {t.checkout}
        </span>
        <span className="text-[#94A394]">→</span>
        <span className="text-[#94A394]">3. {t.orderComplete}</span>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-12 text-center">
          <p className="mb-4 text-sm font-bold text-[#94A394]">{t.emptyCart}</p>
          <Link
            href="/shop"
            className="rounded-full bg-[#D9FF00] px-6 py-2.5 text-xs font-black text-[#070A07]"
          >
            {t.continueShopping}
          </Link>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-white">
                {locale === "ar" ? "بيانات التوصيل" : "Billing & Delivery Details"}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-white">
                    {locale === "ar" ? "الاسم بالكامل *" : "Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-3.5 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-white">
                    {locale === "ar" ? "رقم الموبايل *" : "Mobile Number *"}
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="01xxxxxxxxx"
                    className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-3.5 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-white">
                  {locale === "ar" ? "منطقة الشحن / المحافظة *" : "Shipping Zone / Governorate *"}
                </label>
                <select
                  value={zoneId}
                  onChange={(e) => setZoneId(e.target.value)}
                  className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-3.5 py-2.5 text-sm font-bold text-white focus:border-[#D9FF00] focus:outline-none"
                >
                  {shippingZones.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.name[locale]} — {z.eta[locale]} (
                      {z.fee === 0
                        ? locale === "ar"
                          ? "مجاني"
                          : "Free"
                        : formatEGP(z.fee, locale)}
                      )
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-white">
                  {locale === "ar" ? "العنوان بالتفصيل *" : "Street Address *"}
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-3.5 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-white">
                  {locale === "ar" ? "ملاحظات الطلب (اختياري)" : "Order Notes (optional)"}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-3.5 py-2 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                />
              </div>
            </div>

            <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-4">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-[#D9FF00]" />
                <h2 className="text-lg font-extrabold text-white">
                  {locale === "ar" ? "طريقة الدفع" : "Payment Method"}
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label
                  className={`cursor-pointer rounded-2xl border p-4 transition ${
                    paymentMethod === "cod"
                      ? "border-[#D9FF00] bg-[#172217]"
                      : "border-[#243424] bg-[#0B100B] hover:border-[#D9FF00]/50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="accent-[#D9FF00]"
                    />
                    <span className="text-xs font-extrabold text-white">
                      {locale === "ar" ? "الدفع عند الاستلام" : "Cash on Delivery"}
                    </span>
                  </div>
                  <p className="mt-1.5 ps-5 text-[11px] text-[#94A394]">
                    {locale === "ar" ? "نقداً عند استلام الطلب" : "Pay cash upon delivery"}
                  </p>
                </label>

                <label
                  className={`relative cursor-pointer rounded-2xl border p-4 transition ${
                    paymentMethod === "wallet"
                      ? "border-[#D9FF00] bg-[#172217]"
                      : "border-[#243424] bg-[#0B100B] hover:border-[#D9FF00]/50"
                  }`}
                >
                  <span className="absolute -top-2.5 end-3 rounded-full bg-[#D9FF00] px-2.5 py-0.5 text-[10px] font-black text-[#070A07] shadow">
                    {locale === "ar" ? "خصم 50% على التوصيل" : "50% OFF DELIVERY"}
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="payment"
                      value="wallet"
                      checked={paymentMethod === "wallet"}
                      onChange={() => setPaymentMethod("wallet")}
                      className="accent-[#D9FF00]"
                    />
                    <span className="text-xs font-extrabold text-white">
                      {locale === "ar" ? "محفظة إلكترونية" : "E-Wallet"}
                    </span>
                  </div>
                  <p className="mt-1.5 ps-5 text-[11px] text-[#94A394]">
                    {locale === "ar"
                      ? "فودافون كاش / أورانج / اتصالات / إنستاباي"
                      : "Vodafone / Orange / e& Cash / InstaPay"}
                  </p>
                </label>
              </div>

              {paymentMethod === "wallet" && (
                <div className="rounded-2xl border border-[#D9FF00]/40 bg-[#0B100B] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-[#D9FF00]">
                      <Wallet className="h-4 w-4" />
                      <span>
                        {locale === "ar"
                          ? "حوّل المبلغ على رقم المحفظة:"
                          : "Transfer total to E-Wallet number:"}
                      </span>
                    </div>
                    <span
                      dir="ltr"
                      className="rounded-xl bg-[#161E16] border border-[#243424] px-3 py-1 text-sm font-black text-[#D9FF00] tabular-nums"
                    >
                      {STORE_INFO.phoneDisplay}
                    </span>
                  </div>

                  <p className="text-[11px] text-[#94A394]">
                    {locale === "ar"
                      ? "تم تطبيق خصم 50% على مصاريف الشحن كعرض خاص للدفع بالمحفظة الإلكترونية. يرجى رفع صورة (سكرين شوت) التحويل لتأكيد الطلب."
                      : "50% delivery discount applied! Please upload a screenshot of your transfer to confirm your order."}
                  </p>

                  {screenshotPreview ? (
                    <div className="flex items-center gap-3 rounded-xl border border-[#243424] bg-[#111611] p-2.5">
                      <img
                        src={screenshotPreview}
                        alt="Transfer screenshot preview"
                        className="h-16 w-16 rounded-lg object-cover border border-[#243424]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-xs font-bold text-white">
                          {screenshotFile?.name}
                        </p>
                        <p className="text-[11px] text-[#24D800]">
                          {locale === "ar" ? "تم إرفاق الصورة" : "Screenshot attached"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (screenshotPreview) URL.revokeObjectURL(screenshotPreview);
                          setScreenshotFile(null);
                          setScreenshotPreview(null);
                        }}
                        className="rounded-full p-1.5 text-[#94A394] hover:bg-white/10 hover:text-red-400"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#D9FF00]/50 bg-[#111611] px-4 py-3 text-xs font-extrabold text-[#D9FF00] hover:bg-[#161E16] transition">
                      <Upload className="h-4 w-4" />
                      <span>
                        {locale === "ar"
                          ? "ارفع سكرين شوت التحويل *"
                          : "Upload Transfer Screenshot *"}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleScreenshotChange}
                        className="hidden"
                      />
                    </label>
                  )}

                  {screenshotError && (
                    <p className="text-xs font-bold text-red-400">{screenshotError}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-white">
                {locale === "ar" ? "طلبك" : "Your Order"}
              </h2>
              <div className="divide-y divide-[#1E2A1E] rounded-2xl border border-[#1E2A1E] bg-[#0B100B] px-4">
                {cart.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId ?? "default"}`}
                    className="flex items-center justify-between gap-2 py-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-white">
                        {item.name[locale]} × {item.quantity}
                      </p>
                      {item.variantLabel && (
                        <p className="text-[11px] text-[#94A394]">{item.variantLabel[locale]}</p>
                      )}
                    </div>
                    <span className="font-extrabold text-[#D9FF00]">
                      {formatEGP(item.unitPrice * item.quantity, locale)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Promo Coupon Box */}
              <div className="rounded-2xl border border-[#243424] bg-[#0B100B] p-3.5 space-y-2">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#D9FF00]">
                  <TicketPercent className="h-4 w-4" />
                  <span>
                    {locale === "ar" ? "هل لديك كوبون خصم؟" : "Have a promo coupon?"}
                  </span>
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="LION15"
                    disabled={Boolean(appliedCoupon)}
                    className="flex-1 rounded-xl border border-[#243424] bg-[#111611] px-3 py-2 text-xs font-bold uppercase text-white placeholder:text-[#667766] focus:border-[#D9FF00] focus:outline-none disabled:opacity-60"
                  />
                  {appliedCoupon ? (
                    <button
                      type="button"
                      onClick={() => {
                        setAppliedCoupon(null);
                        setCouponInput("");
                      }}
                      className="rounded-xl border border-red-500/40 bg-red-950/30 px-4 py-2 text-xs font-bold text-red-300"
                    >
                      {locale === "ar" ? "إزالة" : "Remove"}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={couponLoading}
                      onClick={handleApplyCoupon}
                      className="rounded-xl bg-[#D9FF00] px-4 py-2 text-xs font-black text-[#070A07] hover:bg-white disabled:opacity-60"
                    >
                      {couponLoading
                        ? "..."
                        : locale === "ar"
                          ? "تطبيق"
                          : "Apply"}
                    </button>
                  )}
                </div>
                {appliedCoupon && (
                  <p className="text-[11px] font-bold text-[#24D800]">
                    {locale === "ar"
                      ? `تم تطبيق الكوبون ${appliedCoupon.code} — وفرت ${formatEGP(appliedCoupon.discountAmount, locale)}`
                      : `Coupon ${appliedCoupon.code} applied — saved ${formatEGP(appliedCoupon.discountAmount, locale)}`}
                  </p>
                )}
                {couponError && (
                  <p className="text-[11px] font-bold text-red-400">{couponError}</p>
                )}
              </div>

              <div className="space-y-2 border-b border-[#1E2A1E] pb-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#94A394]">{t.subtotal}</span>
                  <span className="font-bold text-white">{formatEGP(cartSubtotal, locale)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-[#24D800]">
                    <span>
                      {locale === "ar" ? `خصم الكوبون (${appliedCoupon?.code})` : `Coupon (${appliedCoupon?.code})`}
                    </span>
                    <span className="font-bold">-{formatEGP(couponDiscount, locale)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="inline-flex items-center gap-1 text-[#94A394]">
                    <Truck className="h-4 w-4 text-[#D9FF00]" />
                    {zone.name[locale]}
                  </span>
                  <span className="font-bold text-[#D9FF00]">
                    {shippingFee === 0 ? (
                      locale === "ar" ? "مجاني" : "FREE"
                    ) : paymentMethod === "wallet" && baseShippingFee > shippingFee ? (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="line-through text-xs text-[#667766]">
                          {formatEGP(baseShippingFee, locale)}
                        </span>
                        <span>{formatEGP(shippingFee, locale)}</span>
                      </span>
                    ) : (
                      formatEGP(shippingFee, locale)
                    )}
                  </span>
                </div>
              </div>

              <div className="flex justify-between text-xl font-black text-[#D9FF00]">
                <span className="text-white">{locale === "ar" ? "الإجمالي النهائي" : "Total"}</span>
                <span>{formatEGP(grandTotal, locale)}</span>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#D9FF00] py-3.5 text-sm font-black text-[#070A07] shadow-lg transition hover:bg-white"
              >
                <ShieldCheck className="h-5 w-5" />
                <span>{locale === "ar" ? "تأكيد الطلب الآن" : "Place Order"}</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
