import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Alexandria, Manrope } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/Header";
import { CategoryRail } from "@/components/CategoryRail";
import { CartDrawer } from "@/components/CartDrawer";
import { AccountDrawer } from "@/components/AccountDrawer";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { PhoneOnboardingModal } from "@/components/PhoneOnboardingModal";

const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["latin", "arabic"],
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Lion Fitness Store | Supplements, Healthy Meals & Sports Equipment",
  description:
    "Egypt's premier destination for certified sports supplements, fresh macro-counted healthy meals, and pro-grade fitness equipment.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("lf_locale")?.value;
  const initialLocale = cookieLocale === "ar" ? "ar" : "en";
  const initialDir = initialLocale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={initialLocale}
      dir={initialDir}
      className={`${alexandria.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#070A07] text-[#E5EAE5]">
        <StoreProvider initialLocale={initialLocale}>
          <Preloader />
          <PhoneOnboardingModal />
          <CategoryRail />
          <Header />
          <main className="flex-1 lg:ps-14">{children}</main>
          <Footer />
          <CartDrawer />
          <AccountDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
