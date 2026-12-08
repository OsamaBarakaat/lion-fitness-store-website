"use client";

import React, { useEffect, useState } from "react";
import { KeyRound, Package, UserCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { API_URL } from "@/lib/backend";
import { formatEGP } from "@/data/catalog";
import {
  getOrderStatusInfo,
  OrderTracker,
  TrackedOrder,
} from "@/components/OrderTracker";

export default function AccountPage() {
  const {
    locale,
    t,
    authUser,
    authLoading,
    loginWithEmail,
    registerWithEmail,
    loginWithOAuth,
    submitForgotPassword,
    logout,
  } = useStore();

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotPhone, setForgotPhone] = useState("");
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [trackParam, setTrackParam] = useState("");
  const [myOrders, setMyOrders] = useState<TrackedOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<TrackedOrder | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tr = params.get("track");
    if (tr) setTrackParam(tr);
  }, []);

  useEffect(() => {
    if (!authUser) {
      setMyOrders([]);
      return;
    }
    setOrdersLoading(true);
    const qs = new URLSearchParams();
    if (authUser.id) qs.set("customerId", authUser.id);
    if (authUser.email) qs.set("email", authUser.email);
    fetch(`${API_URL}/orders/customer?${qs.toString()}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setMyOrders(data);
      })
      .catch(() => {})
      .finally(() => setOrdersLoading(false));
  }, [authUser]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setSubmitting(true);
    try {
      await loginWithEmail(loginEmail, loginPassword);
      setMessage({
        type: "ok",
        text: locale === "ar" ? "تم تسجيل الدخول بنجاح" : "Signed in successfully",
      });
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Login failed",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setSubmitting(true);
    try {
      const res = await registerWithEmail(regEmail, regPassword, regName, regPhone);
      if (res.requiresEmailConfirmation) {
        setMessage({
          type: "ok",
          text:
            locale === "ar"
              ? "تم إنشاء الحساب! يرجى تأكيد بريدك الإلكتروني."
              : "Account created! Please check your email to confirm.",
        });
      }
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Registration failed",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setSubmitting(true);
    try {
      await submitForgotPassword({
        email: forgotEmail,
        phone: forgotPhone,
        note: "Submitted from Storefront Account page",
      });
      setMessage({
        type: "ok",
        text:
          locale === "ar"
            ? "تم إرسال طلب استعادة كلمة المرور لفريق الدعم بنجاح."
            : "Password reset request sent to our support team.",
      });
      setShowForgot(false);
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Request failed",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-xs text-[#94A394]">
        {locale === "ar" ? "جاري التحقق من الحساب..." : "Checking session..."}
      </div>
    );
  }

  if (authUser) {
    const displayName = authUser.fullName || authUser.email.split("@")[0];
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 space-y-6">
        <div className="rounded-3xl border border-[#243424] bg-[#111611] p-8 text-center">
          <UserCheck className="mx-auto mb-3 h-12 w-12 text-[#D9FF00]" />
          <h1 className="text-2xl font-black text-white">
            {locale === "ar"
              ? `أهلاً بك يا ${displayName}`
              : `Welcome, ${displayName}`}
          </h1>
          <p className="mt-1 text-xs text-[#D9FF00]" dir="ltr">
            {authUser.email}
            {authUser.phone ? ` • ${authUser.phone}` : ""}
          </p>
          <p className="mt-2 text-xs text-[#94A394]">
            {locale === "ar"
              ? "حسابك مفعّل وجاهز للتسوق ومتابعة طلباتك ومفضلتك."
              : "Your account is active and ready for shopping, orders, and wishlist."}
          </p>
          <button
            type="button"
            onClick={logout}
            className="mt-6 rounded-full bg-[#D9FF00] px-6 py-2.5 text-xs font-black text-[#070A07] cursor-pointer"
          >
            {locale === "ar" ? "تسجيل الخروج" : "Sign out"}
          </button>
        </div>

        {/* My Orders List */}
        <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-4">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <Package className="h-5 w-5 text-[#D9FF00]" />
            {locale === "ar" ? "طلباتي" : "My Orders"}
          </h2>

          {ordersLoading ? (
            <p className="text-xs text-[#94A394]">
              {locale === "ar" ? "جاري تحميل طلباتك..." : "Loading your orders..."}
            </p>
          ) : myOrders.length === 0 ? (
            <p className="text-xs text-[#94A394]">
              {locale === "ar"
                ? "لا توجد طلبات مسجلة على هذا الحساب بعد. يمكنك تتبع أي طلب برقم الطلب أدناه."
                : "No orders linked to this account yet. You can track any order by number below."}
            </p>
          ) : (
            <div className="space-y-2.5">
              {myOrders.map((ord) => {
                const st = getOrderStatusInfo(ord.status, locale);
                return (
                  <button
                    key={ord.id}
                    type="button"
                    onClick={() => setSelectedOrder(ord)}
                    className="w-full text-start rounded-2xl border border-[#243424] bg-[#0B100B] hover:border-[#D9FF00]/60 p-4 flex flex-wrap items-center justify-between gap-3 transition cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          dir="ltr"
                          className="text-xs font-black text-[#D9FF00] tabular-nums"
                        >
                          #{ord.orderNumber}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${st.cls}`}
                        >
                          <st.Icon className="h-3 w-3" />
                          {st.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#94A394]" dir="ltr">
                        {new Date(ord.createdAt).toLocaleDateString(
                          locale === "ar" ? "ar-EG" : "en-GB"
                        )}{" "}
                        • {ord.items.length}{" "}
                        {locale === "ar" ? "منتجات" : "items"}
                      </p>
                    </div>
                    <span className="text-sm font-black text-white tabular-nums">
                      {formatEGP(Number(ord.total), locale)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <OrderTracker initialOrder={selectedOrder} initialCode={trackParam} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-black text-white">{t.myAccount}</h1>

      {message && (
        <div
          className={`mb-6 rounded-2xl border px-4 py-3 text-xs font-bold ${
            message.type === "err"
              ? "border-red-500/40 bg-red-950/40 text-red-300"
              : "border-[#D9FF00]/40 bg-[#0B3D1C]/40 text-[#D9FF00]"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Login Card */}
        <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-4">
          <form onSubmit={handleLogin} className="space-y-4">
            <h2 className="text-lg font-extrabold text-[#D9FF00]">
              {locale === "ar" ? "تسجيل الدخول" : "Login"}
            </h2>
            <input
              type="email"
              dir="ltr"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder={
                locale === "ar" ? "البريد الإلكتروني *" : "Email address *"
              }
              className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
            />
            <input
              type="password"
              dir="ltr"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder={locale === "ar" ? "كلمة المرور *" : "Password *"}
              className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-[#D9FF00] py-3 text-sm font-black text-[#070A07] transition hover:bg-white disabled:opacity-60"
            >
              {submitting ? "..." : locale === "ar" ? "دخول" : "Log in"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setShowForgot((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#94A394] hover:text-[#D9FF00]"
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span>
              {locale === "ar"
                ? "نسيت كلمة المرور؟"
                : "Forgot your password?"}
            </span>
          </button>

          {showForgot && (
            <form
              onSubmit={handleForgot}
              className="rounded-2xl border border-[#243424] bg-[#0B100B] p-4 space-y-3"
            >
              <p className="text-xs font-bold text-[#D9FF00]">
                {locale === "ar"
                  ? "أرسل طلباً لاستعادة كلمة المرور"
                  : "Request Password Reset"}
              </p>
              <input
                type="email"
                dir="ltr"
                required
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full rounded-xl border border-[#243424] bg-[#111611] px-3 py-2 text-xs text-white"
              />
              <input
                type="tel"
                dir="ltr"
                value={forgotPhone}
                onChange={(e) => setForgotPhone(e.target.value)}
                placeholder="01xxxxxxxxx"
                className="w-full rounded-xl border border-[#243424] bg-[#111611] px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#0B7A2F] py-2 text-xs font-bold text-white"
              >
                {locale === "ar" ? "إرسال الطلب" : "Send Reset Request"}
              </button>
            </form>
          )}

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={() => loginWithOAuth("google")}
              className="rounded-xl border border-[#243424] bg-[#0B100B] py-2.5 text-xs font-bold text-white hover:border-[#D9FF00]"
            >
              Google
            </button>
            <button
              type="button"
              onClick={() => loginWithOAuth("facebook")}
              className="rounded-xl border border-[#243424] bg-[#0B100B] py-2.5 text-xs font-bold text-[#60A5FA] hover:border-[#D9FF00]"
            >
              Facebook
            </button>
          </div>
        </div>

        {/* Register Card */}
        <form
          onSubmit={handleRegister}
          className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-4 h-fit"
        >
          <h2 className="text-lg font-extrabold text-white">
            {locale === "ar" ? "حساب جديد" : "Register"}
          </h2>
          <input
            type="text"
            required
            value={regName}
            onChange={(e) => setRegName(e.target.value)}
            placeholder={locale === "ar" ? "الاسم الكامل *" : "Full name *"}
            className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
          />
          <input
            type="tel"
            required
            dir="ltr"
            value={regPhone}
            onChange={(e) => setRegPhone(e.target.value)}
            placeholder={locale === "ar" ? "رقم الهاتف * (010xxxxxxxx)" : "Phone number * (010xxxxxxxx)"}
            className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none tabular-nums"
          />
          <input
            type="email"
            dir="ltr"
            required
            value={regEmail}
            onChange={(e) => setRegEmail(e.target.value)}
            placeholder={
              locale === "ar" ? "البريد الإلكتروني *" : "Email address *"
            }
            className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
          />
          <input
            type="password"
            dir="ltr"
            required
            minLength={6}
            value={regPassword}
            onChange={(e) => setRegPassword(e.target.value)}
            placeholder={
              locale === "ar" ? "كلمة المرور (6 أحرف على الأقل) *" : "Create password (min 6 chars) *"
            }
            className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
          />
          <p className="text-xs text-[#94A394]">
            {locale === "ar"
              ? "أنشئ حسابك لمتابعة طلبات المكملات، الوجبات الصحية، والمعدات."
              : "Create an account to track orders, save favorite fit meals, and unlock exclusive deals."}
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full border border-[#D9FF00] py-3 text-sm font-black text-[#D9FF00] transition hover:bg-[#D9FF00] hover:text-[#070A07] disabled:opacity-60"
          >
            {submitting
              ? "..."
              : locale === "ar"
                ? "إنشاء الحساب"
                : "Register"}
          </button>
        </form>
      </div>

      <div className="mt-8">
        <OrderTracker initialCode={trackParam} />
      </div>
    </div>
  );
}
