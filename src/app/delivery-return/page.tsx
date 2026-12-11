"use client";

import React from "react";
import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/data/catalog";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_ZONES } from "@/data/stores";

export default function DeliveryReturnPage() {
  const { locale, t, siteSettings } = useStore();
  const shippingZones =
    siteSettings.shippingZones && siteSettings.shippingZones.length > 0
      ? siteSettings.shippingZones
      : SHIPPING_ZONES;
  const freeThreshold =
    siteSettings.freeShippingThreshold ?? FREE_SHIPPING_THRESHOLD;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="rounded-3xl border border-[#243424] bg-gradient-to-br from-[#0B100B] to-[#0B3D1C] p-8 text-white">
        <h1 className="text-3xl font-black">{t.navDelivery}</h1>
        <p className="mt-2 text-sm text-white/80">
          {locale === "ar"
            ? `توصيل سريع لجميع محافظات مصر مع شحن مجاني للطلبات فوق ${formatEGP(freeThreshold, locale)}.`
            : `Fast nationwide delivery across Egypt with FREE shipping on orders over ${formatEGP(freeThreshold, locale)}.`}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6">
          <div className="mb-4 flex items-center gap-2">
            <Truck className="h-5 w-5 text-[#D9FF00]" />
            <h2 className="text-lg font-extrabold text-white">
              {t.deliveryShippingRates}
            </h2>
          </div>
          <div className="divide-y divide-[#1E2A1E]">
            {shippingZones.map((z) => (
              <div key={z.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-extrabold text-white">{z.name[locale]}</p>
                  <p className="text-xs text-[#94A394]">{z.eta[locale]}</p>
                </div>
                <span className="rounded-full bg-[#172217] px-3 py-1 text-xs font-extrabold text-[#D9FF00]">
                  {z.fee === 0
                    ? locale === "ar"
                      ? "مجاني"
                      : "Free"
                    : formatEGP(z.fee, locale)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6">
            <div className="mb-3 flex items-center gap-2">
              <RotateCcw className="h-5 w-5 text-[#D9FF00]" />
              <h2 className="text-lg font-extrabold text-white">
                {locale === "ar" ? "سياسة الاسترجاع (14 يوم)" : "14-Day Return Policy"}
              </h2>
            </div>
            <ul className="space-y-2 text-xs leading-relaxed text-[#B5C2B5]">
              <li>
                •{" "}
                {locale === "ar"
                  ? "يحق للعميل استرجاع أو استبدال المكملات والمعدات خلال 14 يوماً بشرط عدم فتح الختم الأصلي."
                  : "Supplements & fitness equipment can be returned within 14 days if unopened and in original sealed packaging."}
              </li>
              <li>
                •{" "}
                {locale === "ar"
                  ? "الوجبات الصحية الطازجة تخضع لفحص الجودة عند الاستلام الفوري لضمان سلامة الغذاء."
                  : "Fresh healthy meals are covered by instant quality replacement upon delivery inspection."}
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6">
            <div className="mb-2 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#D9FF00]" />
              <h3 className="text-base font-extrabold text-white">
                {locale === "ar" ? "ضمان المنتجات الأصلية 100%" : "100% Authenticity Guarantee"}
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-[#B5C2B5]">
              {locale === "ar"
                ? "جميع المكملات الغذائية في لايون فيتنس مستوردة رسمياً ومسجلة برقم باركود قابل للتحقق."
                : "Every supplement at Lion Fitness Store is officially sourced with a verifiable manufacturer barcode."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
