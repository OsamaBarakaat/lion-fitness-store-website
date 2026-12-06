import { InfoPageLayout } from "@/components/InfoPageLayout";

export default function AboutPage() {
  return (
    <InfoPageLayout
      title={{ en: "About Lion Fitness Store", ar: "عن متجر لايون فيتنس" }}
      subtitle={{
        en: "Egypt's all-in-one fitness ecosystem for supplements, healthy meals, and pro equipment.",
        ar: "منظومة اللياقة المتكاملة في مصر للمكملات الغذائية، الوجبات الصحية، والمعدات الرياضية.",
      }}
      sections={[
        {
          heading: { en: "100% Certified Supplements", ar: "مكملات غذائية أصلية 100%" },
          body: {
            en: "We partner directly with authorized global and local distributors so every tub of Whey Protein, Creatine, and Pre-Workout carries a verifiable authenticity barcode.",
            ar: "نتعاون مباشرة مع الوكلاء المعتمدين لضمان أن كل عبوة واي بروتين أو كرياتين أصلية ومختومة بباركود قابل للتحقق.",
          },
        },
        {
          heading: { en: "Lion Fit Kitchen", ar: "مطبخ لايون للوجبات الصحية" },
          body: {
            en: "Fresh high-protein meals cooked daily with zero seed oils and exact macro counts to save athletes hours of weekly prep.",
            ar: "وجبات عالية البروتين تُطهى طازجة يومياً بدون زيوت مهدرجة وبماكروز محسوبة بدقة.",
          },
        },
        {
          heading: { en: "Lion Pro Gear", ar: "معدات لايون الاحترافية" },
          body: {
            en: "Commercial-grade adjustable dumbbells, FID weight benches, and cast iron kettlebells engineered for home and studio gyms.",
            ar: "دمبلز قابلة للتعديل، بنشات تمارين وكيتل بيل بمواصفات احترافية للجيم المنزلي والتجاري.",
          },
        },
      ]}
    />
  );
}
