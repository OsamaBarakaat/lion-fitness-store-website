"use client";

import React from "react";
import { ArrowUpRight, Clock, CreditCard, MapPin, Phone, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { STORE_BRANCHES } from "@/data/stores";

export default function StoresPage() {
  const { locale, t } = useStore();

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-8 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-3xl border border-[#243424] bg-gradient-to-br from-[#0B100B] via-[#0F2413] to-[#0B3D1C] p-8 text-white">
        <span className="inline-block rounded-full bg-[#D9FF00] px-3 py-1 text-xs font-black text-[#070A07]">
          {locale === "ar" ? "الفرع الرئيسي" : "FLAGSHIP STORE"}
        </span>
        <h1 className="mt-3 text-3xl font-black">{t.nearestBranchTitle}</h1>
        <p className="mt-2 max-w-2xl text-sm text-white/80">
          {t.nearestBranchSubtitle}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
            <ShoppingBag className="h-6 w-6 text-[#D9FF00]" />
            <div className="text-xs">
              <p className="font-extrabold text-white">
                {locale === "ar" ? "استلام مجاني من الفرع" : "Free In-Store Pickup"}
              </p>
              <p className="text-[#94A394]">
                {locale === "ar" ? "اطلب أونلاين واستلم في نفس اليوم" : "Order online & collect same day"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
            <CreditCard className="h-6 w-6 text-[#D9FF00]" />
            <div className="text-xs">
              <p className="font-extrabold text-white">
                {locale === "ar" ? "تقسيط فوري بالفرع" : "valU & Aman In-Store"}
              </p>
              <p className="text-[#94A394]">
                {locale === "ar" ? "خطط تقسيط بدون فوائد" : "0% installment plans available"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
            <Phone className="h-6 w-6 text-[#D9FF00]" />
            <div className="text-xs">
              <p className="font-extrabold text-white">
                {locale === "ar" ? "استشارة تغذية مجانية" : "Free Expert Advice"}
              </p>
              <p className="text-[#94A394]">
                {locale === "ar" ? "أخصائيو مكملات وتغذية رياضية" : "Certified coaches at Hulk Gym"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 max-w-2xl">
        {STORE_BRANCHES.map((branch) => (
          <div
            key={branch.id}
            className="flex flex-col justify-between rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 shadow-lg transition hover:border-[#D9FF00]"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#172217] px-3 py-1 text-xs font-extrabold text-[#D9FF00]">
                  {branch.city[locale]}
                </span>
                <MapPin className="h-4 w-4 text-[#D9FF00]" />
              </div>
              <h2 className="text-lg font-extrabold text-white">
                {branch.name[locale]}
              </h2>
              <p className="text-sm leading-relaxed text-[#B5C2B5]">
                {branch.address[locale]}
              </p>
              <div className="space-y-1.5 pt-2 text-xs text-[#94A394]">
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#D9FF00]" />
                  <span>{branch.hours[locale]}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#D9FF00]" />
                  <span>{branch.phone}</span>
                </p>
              </div>
            </div>

            <a
              href={branch.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#D9FF00] py-3 text-xs font-black text-[#070A07] transition hover:bg-white"
            >
              <span>{t.directions}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
