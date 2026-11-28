import BookCard from "@/components/BookCard";
import { books } from "@/data/books";
import { site } from "@/data/site";
import { contactLink } from "@/lib/whatsapp";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>{site.tagline}</h1>
          <p>{site.description}</p>
          <a className="btn btn-wa" href={contactLink()} target="_blank" rel="noopener noreferrer">
            تواصل معنا عبر واتساب
          </a>
        </div>
      </section>

      <section className="section" id="books">
        <div className="container">
          <h2>الكتب المتوفرة</h2>
          <div className="grid">
            {books.map((b) => (
              <BookCard key={b.slug} book={b} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
