"use client";

import React, { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ContactsPage() {
  const { locale, t, siteSettings: STORE_INFO } = useStore();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
      <div className="rounded-3xl border border-[#243424] bg-gradient-to-br from-[#0B100B] to-[#0B3D1C] p-8 text-white">
        <h1 className="text-3xl font-black">{t.navContacts}</h1>
        <p className="mt-2 text-sm text-white/80">
          {locale === "ar"
            ? "فريق دعم لايون فيتنس متاح 24/7 للإجابة عن استفسارات المكملات، الوجبات، والمعدات."
            : "Lion Fitness customer care & sports nutritionists are available 24/7."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9FF00] text-[#070A07]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-[#94A394]">{t.supportLabel}</p>
                <a
                  href={`tel:${STORE_INFO.phoneRaw}`}
                  dir="ltr"
                  className="inline-block text-sm font-extrabold text-white tabular-nums"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-[#94A394]">WhatsApp</p>
                <a
                  href={STORE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-extrabold text-white"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#172217] text-[#D9FF00]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-[#94A394]">Instagram</p>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-extrabold text-[#D9FF00] underline"
                >
                  @lion.fitness.store
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#172217] text-[#D9FF00]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-[#94A394]">Flagship</p>
                <p className="text-xs font-bold text-white">
                  {locale === "ar" ? STORE_INFO.locationNameAr : STORE_INFO.locationNameEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[#1E2A1E] bg-[#111611] p-6 md:col-span-7">
          {sent ? (
            <div className="py-12 text-center">
              <p className="text-lg font-extrabold text-[#D9FF00]">
                {locale === "ar"
                  ? "تم إرسال رسالتك بنجاح! سيتواصل معك فريقنا قريباً."
                  : "Message sent! Our team will reply shortly."}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-extrabold text-white">
                {locale === "ar" ? "أرسل لنا رسالة" : "Send us a message"}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder={locale === "ar" ? "الاسم *" : "Name *"}
                  className="rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                />
                <input
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  dir="ltr"
                  required
                  onInput={(e) => {
                    e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "");
                  }}
                  placeholder={locale === "ar" ? "رقم الموبايل *" : "Phone *"}
                  className="rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
                />
              </div>
              <input
                type="email"
                required
                placeholder={locale === "ar" ? "البريد الإلكتروني *" : "Email *"}
                className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
              />
              <textarea
                required
                rows={4}
                placeholder={locale === "ar" ? "كيف يمكننا مساعدتك؟" : "How can we help?"}
                className="w-full rounded-xl border border-[#243424] bg-[#0B100B] px-4 py-2.5 text-sm text-white focus:border-[#D9FF00] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#D9FF00] px-7 py-3 text-sm font-black text-[#070A07] transition hover:bg-white"
              >
                <Send className="h-4 w-4" />
                <span>{locale === "ar" ? "إرسال الرسالة" : "Send Message"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
