import { site } from "@/data/site";
import { contactLink } from "@/lib/whatsapp";

export const metadata = {
  title: "كيف أطلب كتابي؟",
  description: "خطوات شراء الكتاب الإلكتروني: الطلب عبر واتساب، الدفع بتحويل بنكي RIB، واستلام ملف PDF.",
  alternates: { canonical: "/how-to-order" },
};

const faq = [
  { q: "كم يستغرق استلام الكتاب؟", a: "يُرسل الكتاب في دقائق بعد تأكيد وصول التحويل." },
  { q: "بأي صيغة أستلم الكتاب؟", a: "ملف PDF يمكن قراءته على الهاتف والحاسوب والأجهزة اللوحية." },
  { q: "هل يمكنني مشاركة الكتاب؟", a: "الكتاب للاستخدام الشخصي فقط، ويحمل علامة باسم المشتري." },
];

export default function HowToOrder() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="section">
      <div className="container prose">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <h1 style={{ color: "var(--brand)", marginBottom: 24 }}>كيف أطلب كتابي؟</h1>
        <div className="steps">
          <div className="step"><div><strong>اختر الكتاب</strong><p>تصفّح الكتب واضغط «اطلب عبر واتساب».</p></div></div>
          <div className="step"><div><strong>أرسل الرسالة</strong><p>ستفتح محادثة واتساب برسالة جاهزة تحمل اسم الكتاب.</p></div></div>
          <div className="step"><div><strong>ادفع عبر RIB</strong><p>{site.payment.note}</p></div></div>
          <div className="step"><div><strong>استلم الكتاب</strong><p>أرسل صورة إثبات التحويل وستصلك نسخة PDF مباشرة.</p></div></div>
        </div>

        <h2 style={{ color: "var(--brand)", margin: "36px 0 12px" }}>أسئلة شائعة</h2>
        {faq.map((f) => (
          <div className="box" key={f.q} style={{ marginTop: 12 }}>
            <h2 style={{ fontSize: "1.05rem" }}>{f.q}</h2>
            <p>{f.a}</p>
          </div>
        ))}

        <p style={{ marginTop: 28 }}>
          <a className="btn btn-wa" href={contactLink()} target="_blank" rel="noopener noreferrer">
            عندي سؤال؟ راسلنا على واتساب
          </a>
        </p>
      </div>
    </section>
  );
}
