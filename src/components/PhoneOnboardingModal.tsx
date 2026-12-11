"use client";

import React, { useState } from "react";
import { Phone, ShieldCheck, LogOut } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function PhoneOnboardingModal() {
  const { locale, authUser, authLoading, updateCustomerPhone, logout } = useStore();
  const isAr = locale === "ar";

  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (authLoading || !authUser) return null;
  if (authUser.phone && authUser.phone.trim().length >= 8) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError(
        isAr
          ? "يرجى إدخال رقم هاتف صحيح (10 أرقام على الأقل، مثل 01012345678)"
          : "Please enter a valid phone number (at least 10 digits, e.g. 01012345678)"
      );
      return;
    }

    setSaving(true);
    try {
      await updateCustomerPhone(phone.trim());
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : isAr
          ? "تعذر حفظ رقم الهاتف"
          : "Failed to save phone number"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="w-full max-w-md rounded-3xl border border-[#243424] bg-[#111611] p-7 shadow-2xl space-y-5">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9FF00]/15 border border-[#D9FF00]/40 text-[#D9FF00]">
            <Phone className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-black text-white pt-1">
            {isAr ? "أكمل بيانات حسابك" : "Complete Your Profile"}
          </h2>
          <p className="text-xs text-[#94A394] leading-relaxed">
            {isAr
              ? "رقم الهاتف مطلوب لإتمام التسجيل والتواصل معك بخصوص طلباتك وتأكيد التوصيل."
              : "A valid phone number is required to complete registration and coordinate delivery."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-white">
              {isAr ? "رقم الهاتف *" : "Phone Number *"}
            </label>
            <input
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              required
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="010xxxxxxxx"
              className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-3 text-sm text-white focus:border-[#D9FF00] focus:outline-none tabular-nums"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-3.5 py-2.5 text-xs font-bold text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 rounded-full bg-[#D9FF00] hover:bg-white text-[#070A07] py-3 text-sm font-black transition cursor-pointer disabled:opacity-50"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>
              {saving
                ? isAr
                  ? "جاري الحفظ..."
                  : "Saving..."
                : isAr
                ? "حفظ رقم الهاتف والمتابعة"
                : "Save Phone & Continue"}
            </span>
          </button>
        </form>

        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-[#94A394] hover:text-white transition cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{isAr ? "تسجيل الخروج" : "Sign out"}</span>
        </button>
      </div>
    </div>
  );
}
