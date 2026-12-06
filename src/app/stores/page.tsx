"use client";

import React from "react";
import { ArrowUpRight, Clock, CreditCard, MapPin, Phone, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { STORE_BRANCHES } from "@/data/stores";

export default function StoresPage() {
  const { locale, t } = useStore();

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-8 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-3xl bg-[#0B3D1C] p-8 text-white">
        <span className="inline-block rounded-full bg-[#24D800] px-3 py-1 text-xs font-extrabold text-[#0B3D1C]">
          {locale === "ar" ? "فروعنا في مصر" : "STORE LOCATOR"}
        </span>
        <h1 className="mt-3 text-3xl font-black">{t.nearestBranchTitle}</h1>
        <p className="mt-2 max-w-2xl text-sm text-white/80">
          {t.nearestBranchSubtitle}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
            <ShoppingBag className="h-6 w-6 text-[#24D800]" />
            <div className="text-xs">
              <p className="font-extrabold">
                {locale === "ar" ? "استلام مجاني من الفرع" : "Free In-Store Pickup"}
              </p>
              <p className="text-white/75">
                {locale === "ar" ? "اطلب أونلاين واستلم في نفس اليوم" : "Order online & collect same day"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
            <CreditCard className="h-6 w-6 text-[#24D800]" />
            <div className="text-xs">
              <p className="font-extrabold">
                {locale === "ar" ? "تقسيط فوري بالفرع" : "valU & Aman In-Store"}
              </p>
              <p className="text-white/75">
                {locale === "ar" ? "خطط تقسيط بدون فوائد" : "0% installment plans available"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
            <Phone className="h-6 w-6 text-[#24D800]" />
            <div className="text-xs">
              <p className="font-extrabold">
                {locale === "ar" ? "استشارة تغذية مجانية" : "Free Expert Advice"}
              </p>
              <p className="text-white/75">
                {locale === "ar" ? "أخصائيو مكملات وتغذية رياضية" : "Certified coaches at every branch"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 max-w-2xl">
        {STORE_BRANCHES.map((branch) => (
          <div
            key={branch.id}
            className="flex flex-col justify-between rounded-3xl border border-[#E8E8E8] bg-white p-5 shadow-sm transition hover:border-[#0B7A2F] hover:shadow-lg"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#F3F8F1] px-3 py-1 text-xs font-extrabold text-[#0B7A2F]">
                  {branch.city[locale]}
                </span>
                <MapPin className="h-4 w-4 text-[#0B7A2F]" />
              </div>
              <h2 className="text-base font-extrabold text-[#151515]">
                {branch.name[locale]}
              </h2>
              <p className="text-xs leading-relaxed text-[#464646]">
                {branch.address[locale]}
              </p>
              <div className="space-y-1 pt-2 text-xs text-[#888888]">
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#0B7A2F]" />
                  <span>{branch.hours[locale]}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#0B7A2F]" />
                  <span>{branch.phone}</span>
                </p>
              </div>
            </div>

            <a
              href={branch.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B7A2F] py-2.5 text-xs font-extrabold text-white transition hover:bg-[#0B3D1C]"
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
