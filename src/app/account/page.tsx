"use client";

import React, { useState } from "react";
import { UserCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function AccountPage() {
  const { locale, t } = useStore();
  const [authUser, setAuthUser] = useState<string | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [regEmail, setRegEmail] = useState("");

  if (authUser) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="rounded-3xl border border-[#243424] bg-[#111611] p-8 text-center">
          <UserCheck className="mx-auto mb-3 h-12 w-12 text-[#D9FF00]" />
          <h1 className="text-2xl font-black text-white">
            {locale === "ar" ? `أهلاً بك يا ${authUser}` : `Welcome, ${authUser}`}
          </h1>
          <p className="mt-2 text-xs text-[#94A394]">
            {locale === "ar"
              ? "سيتم ربط سجل الطلبات واشتراكات الوجبات هنا مباشرة مع سيرفر NestJS و Supabase."
              : "Your order history, saved addresses, and fit meal subscriptions will sync here via the NestJS + Supabase backend."}
          </p>
          <button
            type="button"
            onClick={() => setAuthUser(null)}
            className="mt-6 rounded-full bg-[#D9FF00] px-6 py-2.5 text-xs font-black text-[#070A07]"
          >
            {locale === "ar" ? "تسجيل الخروج" : "Sign out"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-8 text-2xl font-black text-white">{t.myAccount}</h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (loginEmail) setAuthUser(loginEmail.split("@")[0]);
          }}
          className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-4"
        >
          <h2 className="text-lg font-extrabold text-[#D9FF00]">
            {locale === "ar" ? "تسجيل الدخول" : "Login"}
          </h2>
          <input
            type="email"
            required
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            placeholder={locale === "ar" ? "البريد الإلكتروني *" : "Email address *"}
            className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
          />
          <input
            type="password"
            required
            placeholder={locale === "ar" ? "كلمة المرور *" : "Password *"}
            className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-full bg-[#D9FF00] py-3 text-sm font-black text-[#070A07] transition hover:bg-white"
          >
            {locale === "ar" ? "دخول" : "Log in"}
          </button>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => setAuthUser("Google Athlete")}
              className="rounded-xl border border-[#243424] bg-[#0B100B] py-2 text-xs font-bold text-white hover:border-[#D9FF00]"
            >
              Google
            </button>
            <button
              type="button"
              onClick={() => setAuthUser("Facebook Athlete")}
              className="rounded-xl border border-[#243424] bg-[#0B100B] py-2 text-xs font-bold text-[#60A5FA] hover:border-[#D9FF00]"
            >
              Facebook
            </button>
          </div>
        </form>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (regEmail) setAuthUser(regEmail.split("@")[0]);
          }}
          className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-4"
        >
          <h2 className="text-lg font-extrabold text-white">
            {locale === "ar" ? "حساب جديد" : "Register"}
          </h2>
          <input
            type="email"
            required
            value={regEmail}
            onChange={(e) => setRegEmail(e.target.value)}
            placeholder={locale === "ar" ? "البريد الإلكتروني *" : "Email address *"}
            className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
          />
          <input
            type="password"
            required
            placeholder={locale === "ar" ? "كلمة المرور *" : "Create password *"}
            className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
          />
          <p className="text-xs text-[#94A394]">
            {locale === "ar"
              ? "أنشئ حسابك لمتابعة طلبات المكملات، الوجبات الصحية، والمعدات."
              : "Create an account to track orders, save favorite fit meals, and unlock exclusive deals."}
          </p>
          <button
            type="submit"
            className="w-full rounded-full border border-[#D9FF00] bg-transparent py-3 text-sm font-black text-[#D9FF00] transition hover:bg-[#D9FF00] hover:text-[#070A07]"
          >
            {locale === "ar" ? "إنشاء حساب" : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}
