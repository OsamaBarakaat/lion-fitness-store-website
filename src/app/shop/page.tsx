import React, { Suspense } from "react";
import { ShopClient } from "@/components/ShopClient";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-6 py-16 text-center text-sm font-bold text-[#0B7A2F]">
          Loading Lion Fitness Store...
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
