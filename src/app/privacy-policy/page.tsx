import { InfoPageLayout } from "@/components/InfoPageLayout";

export default function PrivacyPolicyPage() {
  return (
    <InfoPageLayout
      title={{ en: "Privacy Policy", ar: "سياسة الخصوصية" }}
      subtitle={{
        en: "How Lion Fitness Store protects your account, delivery address, and payment information.",
        ar: "كيف يحمي متجر لايون فيتنس بيانات حسابك وعنوانك ومعلومات الدفع الخاصة بك.",
      }}
      sections={[
        {
          heading: { en: "Data Collection & Usage", ar: "جمع البيانات واستخدامها" },
          body: {
            en: "We only collect the contact and address details needed to fulfill orders, verify branch pickups, and provide customer support.",
            ar: "نجمع فقط بيانات الاتصال والعنوان اللازمة لتنفيذ طلباتك وتأكيد الاستلام من الفروع وتقديم الدعم الفني.",
          },
        },
        {
          heading: { en: "Secure Payment Processing", ar: "أمان المدفوعات الإلكترونية" },
          body: {
            en: "Card and installment transactions are processed securely through encrypted PCI-compliant Egyptian payment gateways.",
            ar: "تتم جميع معاملات البطاقات والتقسيط عبر بوابات دفع إلكترونية مشفرة ومعتمدة بالكامل.",
          },
        },
      ]}
    />
  );
}
