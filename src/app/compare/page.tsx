"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeftRight, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, formatEGP } from "@/data/catalog";

export default function ComparePage() {
  const { locale, t, compareList, toggleCompare } = useStore();
  const items = PRODUCTS.filter((p) => compareList.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center gap-3 border-b border-[#1E2A1E] pb-4">
        <ArrowLeftRight className="h-6 w-6 text-[#D9FF00]" />
        <h1 className="text-2xl font-black text-white">
          {t.compare} ({items.length})
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-12 text-center">
          <p className="mb-4 text-sm font-bold text-[#94A394]">
            {locale === "ar"
              ? "لا توجد منتجات في المقارنة حالياً."
              : "No products added to compare yet."}
          </p>
          <Link
            href="/shop"
            className="inline-block rounded-full bg-[#D9FF00] px-6 py-2.5 text-xs font-black text-[#070A07]"
          >
            {t.continueShopping}
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-[#1E2A1E] bg-[#111611]">
          <table className="w-full min-w-[640px] text-start text-sm text-white">
            <thead>
              <tr className="border-b border-[#1E2A1E] bg-[#0B100B]">
                <th className="p-4 text-start font-extrabold text-[#D9FF00]">
                  {locale === "ar" ? "المواصفة" : "Attribute"}
                </th>
                {items.map((p) => (
                  <th key={p.id} className="p-4 text-start">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${p.slug}`}
                        className="font-extrabold text-white hover:text-[#D9FF00]"
                      >
                        {p.name[locale]}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleCompare(p.id)}
                        className="rounded-full p-1 text-[#94A394] hover:text-red-400"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E2A1E]">
              <tr>
                <td className="p-4 font-bold text-[#94A394]">
                  {locale === "ar" ? "الصورة" : "Image"}
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4">
                    <img
                      src={p.images[0]}
                      alt={p.name[locale]}
                      className="h-24 w-24 rounded-xl bg-[#161F16] object-contain p-2"
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#94A394]">
                  {locale === "ar" ? "السعر" : "Price"}
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 font-extrabold text-[#D9FF00]">
                    {formatEGP(p.salePrice ?? p.price, locale)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#94A394]">
                  {locale === "ar" ? "البراند" : "Brand"}
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 font-semibold">
                    {p.brandName}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#94A394]">{t.origin}</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4">
                    {p.originFlag} {p.originName[locale]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#94A394]">
                  {locale === "ar" ? "الوزن / الحجم" : "Weight / Serving"}
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4">
                    {p.serving ?? p.weight ?? "—"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
