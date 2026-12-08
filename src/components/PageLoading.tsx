"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";

export function PageLoading() {
  const { locale } = useStore();
  const label = locale === "ar" ? "جاري التحميل..." : "Loading...";

  return (
    <div className="flex min-h-[55vh] w-full items-center justify-center px-4">
      <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#111611]/90 px-5 py-2.5 text-xs font-semibold text-zinc-300 shadow-sm">
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#D9FF00]/30 border-t-[#D9FF00]" />
        <span>{label}</span>
      </div>
    </div>
  );
}
