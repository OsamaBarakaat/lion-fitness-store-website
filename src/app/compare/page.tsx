"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeftRight, Star, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/data/catalog";

export default function ComparePage() {
  const { locale, t, products, compareList, toggleCompare } = useStore();
  const items = products
    .filter((p) => compareList.includes(p.id))
    .slice(0, 2);

  return (
    <div className="mx-auto max-w-[1440px] px-3 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#1E2A1E] pb-4">
        <div className="flex items-center gap-3">
          <ArrowLeftRight className="h-6 w-6 text-[#D9FF00]" />
          <h1 className="text-2xl font-black text-white">
            {t.compare} ({items.length}/2)
          </h1>
        </div>
        <p className="text-xs font-semibold text-[#94A394]">
          {locale === "ar"
            ? "يمكنك مقارنة منتجين كحد أقصى جنباً إلى جنب"
            : "Compare up to 2 products side by side"}
        </p>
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
          <table className="w-full min-w-[540px] text-start text-sm text-white">
            <thead>
              <tr className="border-b border-[#1E2A1E] bg-[#0B100B]">
                <th className="w-44 p-4 text-start font-extrabold text-[#D9FF00]">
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
                        aria-label={locale === "ar" ? "إزالة من المقارنة" : "Remove from compare"}
                        className="rounded-full p-1 text-[#94A394] hover:text-red-400 cursor-pointer"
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
                    <Link href={`/product/${p.slug}`} className="inline-block">
                      <img
                        src={p.images[0]}
                        alt={p.name[locale]}
                        className="h-24 w-24 rounded-xl bg-[#161F16] object-contain p-2"
                      />
                    </Link>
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
                    {p.salePrice && (
                      <span className="ms-2 text-xs font-normal text-[#6B7A6B] line-through">
                        {formatEGP(p.price, locale)}
                      </span>
                    )}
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
                <td className="p-4 font-bold text-[#94A394]">
                  {locale === "ar" ? "التقييم" : "Rating"}
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4">
                    <span className="inline-flex items-center gap-1 font-bold">
                      {p.rating.toFixed(1)}
                      <Star className="h-3.5 w-3.5 fill-[#D9FF00] text-[#D9FF00]" />
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#94A394]">
                  {locale === "ar" ? "التوفر" : "Availability"}
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 font-semibold">
                    {p.stock > 0 ? (
                      <span className="text-[#4ADE80]">
                        {locale === "ar" ? "متوفر" : "In Stock"}
                      </span>
                    ) : (
                      <span className="text-red-400">{t.outOfStock}</span>
                    )}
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
              <tr>
                <td className="p-4 font-bold text-[#94A394]">
                  {locale === "ar" ? "الوصف" : "Summary"}
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4 text-xs leading-relaxed text-[#B8C4B8]">
                    {p.shortDescription[locale]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#94A394]">
                  {locale === "ar" ? "عرض المنتج" : "Product"}
                </td>
                {items.map((p) => (
                  <td key={p.id} className="p-4">
                    <Link
                      href={`/product/${p.slug}`}
                      className="inline-block rounded-full bg-[#D9FF00] px-4 py-2 text-xs font-black text-[#070A07] transition hover:bg-white"
                    >
                      {locale === "ar" ? "عرض التفاصيل" : "View Details"}
                    </Link>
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
