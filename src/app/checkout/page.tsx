"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, CreditCard, ShieldCheck, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/data/catalog";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_ZONES } from "@/data/stores";

export default function CheckoutPage() {
  const { locale, t, cart, cartSubtotal, clearCart } = useStore();
  const [zoneId, setZoneId] = useState("cairo-giza");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [orderId, setOrderId] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const zone = SHIPPING_ZONES.find((z) => z.id === zoneId) ?? SHIPPING_ZONES[1];
  const shippingFee = cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : zone.fee;
  const grandTotal = cartSubtotal + shippingFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generated = `LF-${Math.floor(100000 + Math.random() * 900000)}`;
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
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-full bg-[#D9FF00] px-7 py-3 text-sm font-black text-[#070A07] transition hover:bg-white"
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
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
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
                  {SHIPPING_ZONES.map((z) => (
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

            <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-3">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-[#D9FF00]" />
                <h2 className="text-lg font-extrabold text-white">
                  {locale === "ar" ? "طريقة الدفع" : "Payment Method"}
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  {
                    id: "cod",
                    title: locale === "ar" ? "الدفع عند الاستلام" : "Cash on Delivery",
                    sub: locale === "ar" ? "نقداً أو فيزا عند المندوب" : "Cash or POS upon arrival",
                  },
                  {
                    id: "card",
                    title: locale === "ar" ? "بطاقة بنكية / Paymob" : "Visa / Mastercard / Meeza",
                    sub: locale === "ar" ? "دفع إلكتروني آمن" : "Instant secure gateway",
                  },
                  {
                    id: "valu",
                    title: locale === "ar" ? "تقسيط valU / Sympl (0%)" : "valU / Sympl 0% Installments",
                    sub: locale === "ar" ? "حتى 6 شهور بدون فوائد" : "Up to 6 months 0% APR",
                  },
                  {
                    id: "wallet",
                    title: locale === "ar" ? "محفظة إلكترونية" : "Mobile Wallet",
                    sub: locale === "ar" ? "فودافون كاش / أورانج / اتصالات" : "Vodafone / Orange / e& Cash",
                  },
                ].map((pm) => (
                  <label
                    key={pm.id}
                    className={`cursor-pointer rounded-2xl border p-3.5 transition ${
                      paymentMethod === pm.id
                        ? "border-[#D9FF00] bg-[#172217]"
                        : "border-[#243424] bg-[#0B100B] hover:border-[#D9FF00]/50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        value={pm.id}
                        checked={paymentMethod === pm.id}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-[#D9FF00]"
                      />
                      <span className="text-xs font-extrabold text-white">{pm.title}</span>
                    </div>
                    <p className="mt-1 ps-5 text-[11px] text-[#94A394]">{pm.sub}</p>
                  </label>
                ))}
              </div>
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

              <div className="space-y-2 border-b border-[#1E2A1E] pb-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#94A394]">{t.subtotal}</span>
                  <span className="font-bold text-white">{formatEGP(cartSubtotal, locale)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="inline-flex items-center gap-1 text-[#94A394]">
                    <Truck className="h-4 w-4 text-[#D9FF00]" />
                    {zone.name[locale]}
                  </span>
                  <span className="font-bold text-[#D9FF00]">
                    {shippingFee === 0
                      ? locale === "ar"
                        ? "مجاني"
                        : "FREE"
                      : formatEGP(shippingFee, locale)}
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
