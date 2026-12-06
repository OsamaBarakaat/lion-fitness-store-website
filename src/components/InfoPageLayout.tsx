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
      <div className="rounded-3xl border border-[#243424] bg-gradient-to-br from-[#0B100B] to-[#0B3D1C] p-8 text-white">
        <h1 className="text-3xl font-black">{title[locale]}</h1>
        <p className="mt-2 text-sm text-white/80">{subtitle[locale]}</p>
      </div>
      <div className="space-y-4">
        {sections.map((sec, idx) => (
          <div
            key={idx}
            className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6"
          >
            <h2 className="mb-2 text-lg font-extrabold text-[#D9FF00]">
              {sec.heading[locale]}
            </h2>
            <p className="text-sm leading-relaxed text-[#B5C2B5]">
              {sec.body[locale]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
