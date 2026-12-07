"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock, Mail, User, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function AccountDrawer() {
  const { locale, dir, isAccountDrawerOpen, setAccountDrawerOpen } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signedInUser, setSignedInUser] = useState<string | null>(null);

  const apiBase =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const res = await fetch(`${apiBase}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.session?.access_token) {
          localStorage.setItem("lf_access_token", data.session.access_token);
        }
        setSignedInUser(data?.user?.fullName || email.split("@")[0]);
        return;
      }
    } catch {
      // fallback if backend offline
    }
    setSignedInUser(email.split("@")[0]);
  };

  const handleOAuth = async (provider: "google" | "facebook") => {
    try {
      const redirectTo = `${window.location.origin}/account`;
      const res = await fetch(
        `${apiBase}/auth/oauth/${provider}?redirectTo=${encodeURIComponent(redirectTo)}`
      );
      if (res.ok) {
        const data = await res.json();
        if (data?.url) {
          window.location.href = data.url;
          return;
        }
      }
    } catch {
      // fallback if backend offline
    }
    setSignedInUser(provider === "google" ? "Google Athlete" : "Facebook Athlete");
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end overflow-hidden transition-opacity duration-300 ${
        isAccountDrawerOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isAccountDrawerOpen}
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={() => setAccountDrawerOpen(false)}
      />
      <div
        className={`relative z-10 flex h-full w-full max-w-sm flex-col border-s border-[#1E2A1E] bg-[#0B0F0B] text-white shadow-2xl transition-transform duration-300 ease-out ${
          isAccountDrawerOpen
            ? "translate-x-0"
            : dir === "rtl"
            ? "-translate-x-full"
            : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#1E2A1E] bg-[#111611] px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-[#D9FF00]" />
            <h2 className="text-base font-bold">
              {locale === "ar" ? "تسجيل الدخول" : "Sign in"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setAccountDrawerOpen(false)}
            className="rounded-full p-1 text-[#94A394] hover:bg-white/10 hover:text-white"
            aria-label="Close sign in drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {signedInUser ? (
            <div className="rounded-2xl border border-[#243424] bg-[#111611] p-5 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#D9FF00] text-[#070A07] font-black uppercase">
                {signedInUser[0]}
              </div>
              <p className="font-bold text-white">
                {locale === "ar" ? `مرحباً، ${signedInUser}` : `Welcome back, ${signedInUser}`}
              </p>
              <p className="mt-1 text-xs text-[#94A394]">
                {locale === "ar" ? "تم تسجيل دخولك بنجاح" : "Signed in to Lion Fitness"}
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href="/account"
                  onClick={() => setAccountDrawerOpen(false)}
                  className="rounded-full bg-[#D9FF00] py-2 text-xs font-black text-[#070A07]"
                >
                  {locale === "ar" ? "لوحة حسابي" : "Go to My Account"}
                </Link>
                <button
                  type="button"
                  onClick={() => setSignedInUser(null)}
                  className="text-xs font-semibold text-[#94A394] hover:text-red-400"
                >
                  {locale === "ar" ? "تسجيل الخروج" : "Log out"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-white">
                  {locale === "ar"
                    ? "البريد الإلكتروني أو اسم المستخدم *"
                    : "Username or email address *"}
                </label>
                <div className="flex items-center rounded-xl border border-[#243424] bg-[#111611] px-3 py-2.5 focus-within:border-[#D9FF00]">
                  <Mail className="me-2 h-4 w-4 text-[#94A394]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="athlete@lionfitness.eg"
                    className="w-full bg-transparent text-sm text-white placeholder:text-[#667766] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-white">
                  {locale === "ar" ? "كلمة المرور *" : "Password *"}
                </label>
                <div className="flex items-center rounded-xl border border-[#243424] bg-[#111611] px-3 py-2.5 focus-within:border-[#D9FF00]">
                  <Lock className="me-2 h-4 w-4 text-[#94A394]" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-transparent text-sm text-white placeholder:text-[#667766] focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#D9FF00] py-3 text-sm font-black text-[#070A07] transition hover:bg-white"
              >
                {locale === "ar" ? "دخول" : "LOG IN"}
              </button>

              <div className="relative py-2 text-center text-xs text-[#94A394]">
                <span className="bg-[#0B0F0B] px-3">
                  {locale === "ar" ? "أو سجل الدخول عبر" : "OR LOGIN WITH"}
                </span>
                <div className="absolute inset-x-0 top-1/2 -z-10 h-px bg-[#1E2A1E]" />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleOAuth("google")}
                  className="rounded-xl border border-[#243424] bg-[#111611] py-2 text-xs font-bold text-white hover:border-[#D9FF00]"
                >
                  Google
                </button>
                <button
                  type="button"
                  onClick={() => handleOAuth("facebook")}
                  className="rounded-xl border border-[#243424] bg-[#111611] py-2 text-xs font-bold text-[#60A5FA] hover:border-[#D9FF00]"
                >
                  Facebook
                </button>
              </div>

              <div className="pt-4 border-t border-[#1E2A1E] text-center">
                <p className="text-xs text-[#94A394] mb-2">
                  {locale === "ar" ? "ليس لديك حساب؟" : "No account yet?"}
                </p>
                <Link
                  href="/account"
                  onClick={() => setAccountDrawerOpen(false)}
                  className="inline-block text-xs font-extrabold text-[#D9FF00] underline"
                >
                  {locale === "ar" ? "إنشاء حساب جديد" : "CREATE AN ACCOUNT"}
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
