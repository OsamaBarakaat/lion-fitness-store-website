"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Package,
  PackageCheck,
  Search,
  Truck,
  XCircle,
  ShoppingBag,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { API_URL } from "@/lib/backend";
import { formatEGP } from "@/data/catalog";

export type CustomerOrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PREPARING"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED";

export interface TrackedOrderItem {
  id: string;
  productName: string;
  variantLabel?: string | null;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface TrackedOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  city: string;
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  total: number;
  paymentMethod: string;
  status: CustomerOrderStatus;
  createdAt: string;
  items: TrackedOrderItem[];
}

const STEPS: CustomerOrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

export function getOrderStatusInfo(status: CustomerOrderStatus, locale: "ar" | "en") {
  const ar = locale === "ar";
  switch (status) {
    case "PENDING":
      return {
        label: ar ? "قيد المراجعة" : "Pending",
        cls: "bg-amber-500/15 text-amber-400 border-amber-500/30",
        Icon: Clock,
      };
    case "CONFIRMED":
      return {
        label: ar ? "تم التأكيد" : "Confirmed",
        cls: "bg-sky-500/15 text-sky-400 border-sky-500/30",
        Icon: CheckCircle2,
      };
    case "PREPARING":
      return {
        label: ar ? "جاري التجهيز" : "Preparing",
        cls: "bg-indigo-500/15 text-indigo-400 border-indigo-500/30",
        Icon: Package,
      };
    case "OUT_FOR_DELIVERY":
      return {
        label: ar ? "في الطريق إليك" : "Out for Delivery",
        cls: "bg-[#D9FF00]/15 text-[#D9FF00] border-[#D9FF00]/40",
        Icon: Truck,
      };
    case "DELIVERED":
      return {
        label: ar ? "تم التوصيل" : "Delivered",
        cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
        Icon: PackageCheck,
      };
    case "CANCELLED":
      return {
        label: ar ? "ملغي" : "Cancelled",
        cls: "bg-red-500/15 text-red-400 border-red-500/30",
        Icon: XCircle,
      };
  }
}

export function OrderTracker({
  initialOrder,
  initialCode,
}: {
  initialOrder?: TrackedOrder | null;
  initialCode?: string;
}) {
  const { locale } = useStore();
  const isAr = locale === "ar";

  const [code, setCode] = useState(initialCode || initialOrder?.orderNumber || "");
  const [order, setOrder] = useState<TrackedOrder | null>(initialOrder || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const lookup = async (targetCode: string) => {
    const clean = targetCode.trim().replace(/^#/, "");
    if (!clean) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/orders/${encodeURIComponent(clean)}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        setOrder(null);
        setError(
          isAr
            ? "لم يتم العثور على طلب بهذا الرقم. تأكد من الرقم وحاول مرة أخرى."
            : "No order found with this reference number."
        );
        return;
      }
      const data = (await res.json()) as TrackedOrder;
      setOrder(data);
      setCode(data.orderNumber);
    } catch {
      setError(
        isAr ? "تعذر الاتصال بالخادم حالياً." : "Unable to reach server right now."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialOrder) {
      setOrder(initialOrder);
      setCode(initialOrder.orderNumber);
    }
  }, [initialOrder]);

  useEffect(() => {
    if (initialCode && !initialOrder) {
      setCode(initialCode);
      lookup(initialCode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    lookup(code);
  };

  const currentIdx = order ? STEPS.indexOf(order.status) : -1;
  const statusInfo = order ? getOrderStatusInfo(order.status, locale) : null;

  return (
    <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-5">
      <div>
        <h2 className="text-lg font-black text-white flex items-center gap-2">
          <Truck className="h-5 w-5 text-[#D9FF00]" />
          {isAr ? "تتبع حالة الطلب" : "Track Your Order"}
        </h2>
        <p className="text-xs text-[#94A394] mt-1">
          {isAr
            ? "أدخل رقم الطلب (مثل LF-361051) لمتابعة حالة التجهيز والتوصيل لحظة بلحظة"
            : "Enter your order number (e.g. LF-361051) to check live fulfillment status"}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-[#94A394] absolute top-1/2 -translate-y-1/2 start-3.5" />
          <input
            type="text"
            dir="ltr"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="LF-361051"
            className="w-full rounded-xl border border-[#243424] bg-[#0B100B] ps-10 pe-4 py-2.5 text-sm text-white placeholder:text-[#667766] focus:border-[#D9FF00] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !code.trim()}
          className="rounded-xl bg-[#D9FF00] hover:bg-white text-[#070A07] px-6 py-2.5 text-xs font-black transition cursor-pointer disabled:opacity-50"
        >
          {loading
            ? isAr
              ? "جاري البحث..."
              : "Checking..."
            : isAr
            ? "تتبع الآن"
            : "Track Order"}
        </button>
      </form>

      {error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-950/30 px-4 py-3 text-xs font-bold text-red-300">
          {error}
        </div>
      )}

      {order && statusInfo && (
        <div className="rounded-2xl border border-[#243424] bg-[#0B100B] p-5 space-y-5">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span
                  dir="ltr"
                  className="rounded-full bg-[#D9FF00]/15 border border-[#D9FF00]/30 px-3 py-1 text-xs font-black text-[#D9FF00] tabular-nums"
                >
                  #{order.orderNumber}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${statusInfo.cls}`}
                >
                  <statusInfo.Icon className="h-3.5 w-3.5" />
                  {statusInfo.label}
                </span>
              </div>
              <p className="text-[11px] text-[#94A394]" dir="ltr">
                {new Date(order.createdAt).toLocaleString(isAr ? "ar-EG" : "en-GB", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}{" "}
                • {order.city}
              </p>
            </div>

            <div className="text-end">
              <p className="text-[11px] text-[#94A394]">
                {isAr ? "الإجمالي" : "Total"}
              </p>
              <p className="text-lg font-black text-[#D9FF00] tabular-nums">
                {formatEGP(Number(order.total), locale)}
              </p>
            </div>
          </div>

          {/* 5-Stage Progress Stepper */}
          {order.status === "CANCELLED" ? (
            <div className="rounded-xl border border-red-500/30 bg-red-950/30 p-3.5 flex items-center gap-2.5 text-xs font-bold text-red-300">
              <XCircle className="h-4 w-4 shrink-0" />
              <span>
                {isAr
                  ? "تم إلغاء هذا الطلب. تواصل معنا إذا كان لديك أي استفسار."
                  : "This order has been cancelled. Contact support if you need help."}
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {STEPS.map((st, idx) => {
                const info = getOrderStatusInfo(st, locale);
                const StepIcon = info.Icon;
                const reached = currentIdx >= idx;
                const isCurrent = order.status === st;
                return (
                  <div
                    key={st}
                    className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border p-3 text-center transition ${
                      isCurrent
                        ? "border-[#D9FF00] bg-[#D9FF00]/15 text-[#D9FF00]"
                        : reached
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                        : "border-[#1E2A1E] bg-[#111611] text-[#667766]"
                    }`}
                  >
                    <StepIcon className="h-4 w-4" />
                    <span className="text-[11px] font-bold">{info.label}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Items Summary */}
          {Array.isArray(order.items) && order.items.length > 0 && (
            <div className="border-t border-[#1E2A1E] pt-3 space-y-2">
              <p className="text-xs font-bold text-white flex items-center gap-1.5">
                <ShoppingBag className="h-3.5 w-3.5 text-[#D9FF00]" />
                {isAr ? "تفاصيل المنتجات" : "Order Items"}
              </p>
              <div className="space-y-1.5">
                {order.items.map((it) => (
                  <div
                    key={it.id}
                    className="flex items-center justify-between gap-2 text-xs text-zinc-300"
                  >
                    <span className="truncate">
                      <span className="font-bold text-[#D9FF00] tabular-nums">
                        {it.quantity}×
                      </span>{" "}
                      {it.productName}
                      {it.variantLabel ? (
                        <span className="text-[#94A394]"> ({it.variantLabel})</span>
                      ) : null}
                    </span>
                    <span className="font-bold tabular-nums shrink-0">
                      {formatEGP(Number(it.totalPrice), locale)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
