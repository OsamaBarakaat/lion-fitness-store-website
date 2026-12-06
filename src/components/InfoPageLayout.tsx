"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { LocalizedText } from "@/types/store";

export interface InfoSection {
  heading: LocalizedText;
  body: LocalizedText;
}

export function InfoPageLayout({
  title,
  subtitle,
  sections,
}: {
  title: LocalizedText;
  subtitle: LocalizedText;
  sections: InfoSection[];
}) {
  const { locale } = useStore();
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-6">
      <div className="rounded-3xl bg-[#0B3D1C] p-8 text-white">
        <h1 className="text-3xl font-black">{title[locale]}</h1>
        <p className="mt-2 text-sm text-white/80">{subtitle[locale]}</p>
      </div>
      <div className="space-y-4">
        {sections.map((sec, idx) => (
          <div
            key={idx}
            className="rounded-3xl border border-[#E8E8E8] bg-white p-6"
          >
            <h2 className="mb-2 text-lg font-extrabold text-[#0B3D1C]">
              {sec.heading[locale]}
            </h2>
            <p className="text-sm leading-relaxed text-[#464646]">
              {sec.body[locale]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
