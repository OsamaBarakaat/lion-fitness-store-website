import { InfoPageLayout } from "@/components/InfoPageLayout";

export default function TermsPage() {
  return (
    <InfoPageLayout
      title={{ en: "Terms & Conditions", ar: "الشروط والأحكام" }}
      subtitle={{
        en: "Terms governing purchases, pricing, warranties, and returns at Lion Fitness Store.",
        ar: "الشروط والأحكام المنظمة لعمليات الشراء والضمان والاسترجاع في متجر لايون فيتنس.",
      }}
      sections={[
        {
          heading: { en: "Pricing & Promotions", ar: "الأسعار والعروض" },
          body: {
            en: "All prices are listed in Egyptian Pounds (EGP) inclusive of applicable taxes. Bundle offers and coupon codes apply while supplies last.",
            ar: "جميع الأسعار معروضة بالجنيه المصري شاملة الضريبة المطبقة، وتُطبق عروض الباقات وأكواد الخصم حتى نفاد الكمية.",
          },
        },
        {
          heading: { en: "Equipment Warranty", ar: "ضمان المعدات الرياضية" },
          body: {
            en: "Lion Pro Gear fitness equipment carries a 2 to 5 year structural warranty against manufacturing defects as listed on each product page.",
            ar: "تشمل معدات لايون برو جير ضماناً من سنتين إلى 5 سنوات ضد عيوب الصناعة وفقاً لبطاقة كل منتج.",
          },
        },
      ]}
    />
  );
}
