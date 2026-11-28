import { site } from "@/data/site";

export const metadata = {
  title: "عن المؤلف",
  description: `تعرّف على ${site.author}، مؤلف الكتب الإلكترونية في ${site.name}.`,
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <section className="section">
      <div className="container prose">
        <h1 style={{ color: "var(--brand)", marginBottom: 20 }}>عن المؤلف</h1>
        <p>اكتب هنا نبذة قصيرة عنك: من أنت، ولماذا كتبت هذه الكتب، وما الذي يميّزك. القارئ يشتري من شخص يثق به.</p>
        <p>أضف صورتك وروابط حساباتك على وسائل التواصل لزيادة الثقة.</p>
      </div>
    </section>
  );
}
