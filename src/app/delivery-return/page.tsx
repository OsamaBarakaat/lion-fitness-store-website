"use client";

import React from "react";
import { RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/data/catalog";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_ZONES } from "@/data/stores";

export default function DeliveryReturnPage() {
  const { locale, t } = useStore();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="rounded-3xl bg-[#0B3D1C] p-8 text-white">
        <h1 className="text-3xl font-black">{t.navDelivery}</h1>
        <p className="mt-2 text-sm text-white/80">
          {locale === "ar"
            ? `توصيل سريع لجميع محافظات مصر مع شحن مجاني للطلبات فوق ${formatEGP(FREE_SHIPPING_THRESHOLD, locale)}.`
            : `Fast nationwide delivery across Egypt with FREE shipping on orders over ${formatEGP(FREE_SHIPPING_THRESHOLD, locale)}.`}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#E8E8E8] bg-white p-6">
          <div className="mb-4 flex items-center gap-2">
            <Truck className="h-5 w-5 text-[#0B7A2F]" />
            <h2 className="text-lg font-extrabold text-[#151515]">
              {t.deliveryShippingRates}
            </h2>
          </div>
          <div className="divide-y divide-[#F4F4F4]">
            {SHIPPING_ZONES.map((z) => (
              <div key={z.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-extrabold text-[#151515]">{z.name[locale]}</p>
                  <p className="text-xs text-[#888888]">{z.eta[locale]}</p>
                </div>
                <span className="rounded-full bg-[#F3F8F1] px-3 py-1 text-xs font-extrabold text-[#0B7A2F]">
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
          <div className="rounded-3xl border border-[#E8E8E8] bg-[#F3F8F1] p-6">
            <div className="mb-3 flex items-center gap-2">
              <RotateCcw className="h-5 w-5 text-[#0B7A2F]" />
              <h2 className="text-lg font-extrabold text-[#0B3D1C]">
                {locale === "ar" ? "سياسة الاسترجاع (14 يوم)" : "14-Day Return Policy"}
              </h2>
            </div>
            <ul className="space-y-2 text-xs leading-relaxed text-[#464646]">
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

          <div className="rounded-3xl border border-[#E8E8E8] bg-white p-6">
            <div className="mb-2 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#0B7A2F]" />
              <h3 className="text-base font-extrabold text-[#151515]">
                {locale === "ar" ? "ضمان المنتجات الأصلية 100%" : "100% Authenticity Guarantee"}
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-[#464646]">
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
