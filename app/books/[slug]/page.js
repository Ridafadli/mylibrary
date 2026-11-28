import { notFound } from "next/navigation";
import Cover from "@/components/Cover";
import { books, getBook } from "@/data/books";
import { site } from "@/data/site";
import { orderLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return {};
  const title = `${book.title} – كتاب إلكتروني PDF`;
  const images = book.cover ? [{ url: book.cover, width: 600, height: 800, alt: book.title }] : undefined;
  return {
    title,
    description: book.shortDescription,
    keywords: book.keywords,
    alternates: { canonical: `/books/${book.slug}` },
    openGraph: {
      type: "book",
      title,
      description: book.shortDescription,
      url: `/books/${book.slug}`,
      images,
    },
    twitter: { card: "summary_large_image", title, description: book.shortDescription },
  };
}

export default async function BookPage({ params }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const url = `${site.url}/books/${book.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    description: book.shortDescription,
    inLanguage: book.language,
    numberOfPages: book.pages,
    datePublished: String(book.year),
    bookFormat: "https://schema.org/EBook",
    author: { "@type": "Person", name: book.author },
    image: book.cover ? `${site.url}${book.cover}` : undefined,
    url,
    offers: {
      "@type": "Offer",
      price: book.price,
      priceCurrency: site.currency,
      availability: "https://schema.org/InStock",
      url,
    },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: site.url },
      { "@type": "ListItem", position: 2, name: book.title, item: url },
    ],
  };

  return (
    <div className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <article className="book">
        <Cover book={book} priority />
        <div>
          <h1>{book.title}</h1>
          <p className="sub">{book.subtitle}</p>
          <div className="meta">
            <span className="chip">{book.author}</span>
            <span className="chip">{book.category}</span>
            <span className="chip">{book.format}</span>
            <span className="chip">{book.pages} صفحة</span>
          </div>
          <div className="price">
            <strong>{book.price} {site.currencyLabel}</strong>
            {book.oldPrice ? <s>{book.oldPrice} {site.currencyLabel}</s> : null}
          </div>
          <div className="cta">
            <a className="btn btn-wa" href={orderLink(book)} target="_blank" rel="noopener noreferrer">
              اطلب الكتاب عبر واتساب
            </a>
          </div>
          <p style={{ color: "var(--muted)", fontSize: ".9rem" }}>
            الدفع: {site.payment.method} • التسليم: ملف PDF عبر واتساب بعد تأكيد الدفع
          </p>

          <section className="box">
            <h2>عن الكتاب</h2>
            {book.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <section className="box">
            <h2>ماذا ستستفيد؟</h2>
            <ul>
              {book.benefits.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </section>

          {book.excerpt ? (
            <section className="box">
              <h2>مقتطف من الكتاب</h2>
              <blockquote>{book.excerpt}</blockquote>
            </section>
          ) : null}

          <div className="cta">
            <a className="btn btn-wa" href={orderLink(book)} target="_blank" rel="noopener noreferrer">
              اطلب الآن عبر واتساب
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
