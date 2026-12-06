import { InfoPageLayout } from "@/components/InfoPageLayout";

export default function FaqsPage() {
  return (
    <InfoPageLayout
      title={{ en: "Frequently Asked Questions", ar: "الأسئلة الشائعة" }}
      subtitle={{
        en: "Everything you need to know about orders, authenticity, healthy meals, and installments.",
        ar: "كل ما تحتاج معرفته عن الطلبات، المنتجات الأصلية، الوجبات الصحية، والتقسيط.",
      }}
      sections={[
        {
          heading: { en: "How fast is delivery in Egypt?", ar: "ما هي مدة التوصيل داخل مصر؟" },
          body: {
            en: "Cairo & Giza orders arrive within 24–48 hours (healthy meals same/next day). Delta, Canal, and Upper Egypt arrive in 2–5 business days.",
            ar: "تصل طلبات القاهرة والجيزة خلال 24–48 ساعة (والوجبات في نفس اليوم أو اليوم التالي)، والمحافظات خلال 2–5 أيام عمل.",
          },
        },
        {
          heading: { en: "Are 0% installments supported?", ar: "هل يتوفر تقسيط بدون فوائد؟" },
          body: {
            en: "Yes! Pay in up to 6 monthly installments at 0% interest via valU, Sympl, Souhoola, and Paymob online or in our branches.",
            ar: "نعم، يمكنك التقسيط حتى 6 شهور بدون فوائد عبر فاليو، سيمبل، سهولة، وبايموب أونلاين أو في الفروع.",
          },
        },
        {
          heading: { en: "How long do fresh healthy meals stay fresh?", ar: "ما هي مدة صلاحية الوجبات الصحية؟" },
          body: {
            en: "All Lion Fit Kitchen meals are sealed chilled and stay fresh for up to 4 days in the refrigerator (2–4°C).",
            ar: "تُحفظ الوجبات مبردة وتبقى طازجة لمدة تصل إلى 4 أيام داخل الثلاجة.",
          },
        },
      ]}
    />
  );
}
