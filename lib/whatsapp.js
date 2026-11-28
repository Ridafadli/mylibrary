import { site } from "@/data/site";

export function whatsappLink(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function orderLink(book) {
  return whatsappLink(
    `السلام عليكم، أريد شراء الكتاب الإلكتروني: «${book.title}» (${book.price} ${site.currencyLabel}). كيف أتمّ الدفع؟`
  );
}

export function contactLink() {
  return whatsappLink("السلام عليكم، لدي سؤال بخصوص الكتب.");
}
