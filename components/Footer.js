import Link from "next/link";
import { site } from "@/data/site";
import { contactLink } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="cols">
            <div>
              <h4>{site.name}</h4>
              <p>{site.tagline}</p>
            </div>
            <div>
              <h4>روابط</h4>
              <ul>
                <li><Link href="/">الكتب</Link></li>
                <li><Link href="/how-to-order">كيف أطلب؟</Link></li>
                <li><Link href="/about">عن المؤلف</Link></li>
              </ul>
            </div>
            <div>
              <h4>تابعنا</h4>
              <ul>
                <li><a href={site.social.instagram} target="_blank" rel="noopener noreferrer">إنستغرام</a></li>
                <li><a href={site.social.tiktok} target="_blank" rel="noopener noreferrer">تيك توك</a></li>
                <li><a href={site.social.youtube} target="_blank" rel="noopener noreferrer">يوتيوب</a></li>
                <li><a href={site.social.facebook} target="_blank" rel="noopener noreferrer">فيسبوك</a></li>
              </ul>
            </div>
          </div>
          <p className="copy">© {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
      <a
        className="wa-float"
        href={contactLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
      >
        💬
      </a>
    </>
  );
}
