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
      <div className="mb-6 flex items-center gap-3 border-b border-[#E8E8E8] pb-4">
        <ArrowLeftRight className="h-6 w-6 text-[#0B7A2F]" />
        <h1 className="text-2xl font-extrabold text-[#151515]">
          {t.compare} ({items.length})
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-[#E8E8E8] bg-[#F3F8F1] p-12 text-center">
          <p className="mb-4 text-sm font-bold text-[#464646]">
            {locale === "ar"
              ? "لا توجد منتجات في المقارنة حالياً."
              : "No products added to compare yet."}
          </p>
          <Link
            href="/shop"
            className="inline-block rounded-full bg-[#0B7A2F] px-6 py-2.5 text-xs font-bold text-white"
          >
            {t.continueShopping}
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-[#E8E8E8] bg-white">
          <table className="w-full min-w-[640px] text-start text-sm">
            <thead>
              <tr className="border-b border-[#E8E8E8] bg-[#F3F8F1]">
                <th className="p-4 text-start font-extrabold text-[#0B3D1C]">
                  {locale === "ar" ? "المواصفة" : "Attribute"}
                </th>
                {items.map((p) => (
                  <th key={p.id} className="p-4 text-start">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${p.slug}`}
                        className="font-extrabold text-[#151515] hover:text-[#0B7A2F]"
                      >
                        {p.name[locale]}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleCompare(p.id)}
                        className="rounded-full p-1 text-[#888888] hover:text-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F4F4]">
              <tr>
                <td className="p-4 font-bold text-[#888888]">
                  {locale === "ar" ? "الصورة" : "Image"}
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4">
                    <img
                      src={p.images[0]}
                      alt={p.name[locale]}
                      className="h-24 w-24 rounded-xl bg-[#F3F8F1] object-contain p-2"
                    />
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#888888]">
                  {locale === "ar" ? "السعر" : "Price"}
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 font-extrabold text-[#0B7A2F]">
                    {formatEGP(p.salePrice ?? p.price, locale)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#888888]">
                  {locale === "ar" ? "البراند" : "Brand"}
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 font-semibold">
                    {p.brandName}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#888888]">{t.origin}</td>
                {items.map((p) => (
                  <td key={p.id} className="p-4">
                    {p.originFlag} {p.originName[locale]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#888888]">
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
