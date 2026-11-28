import Link from "next/link";
import { site } from "@/data/site";

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <Link href="/" className="logo">
          {site.name}
        </Link>
        <nav className="nav" aria-label="القائمة الرئيسية">
          <Link href="/">الكتب</Link>
          <Link href="/how-to-order">كيف أطلب؟</Link>
          <Link href="/about">عن المؤلف</Link>
        </nav>
      </div>
    </header>
  );
}
