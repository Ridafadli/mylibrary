import Link from "next/link";
import Cover from "./Cover";
import { site } from "@/data/site";

export default function BookCard({ book }) {
  return (
    <article className="card">
      <Link href={`/books/${book.slug}`} aria-label={book.title}>
        <Cover book={book} />
      </Link>
      <div className="card-body">
        <h3>
          <Link href={`/books/${book.slug}`}>{book.title}</Link>
        </h3>
        <span className="author">{book.author}</span>
        <div className="price">
          <strong>
            {book.price} {site.currencyLabel}
          </strong>
          {book.oldPrice ? (
            <s>
              {book.oldPrice} {site.currencyLabel}
            </s>
          ) : null}
        </div>
        <Link className="btn btn-brand" href={`/books/${book.slug}`}>
          تفاصيل الكتاب
        </Link>
      </div>
    </article>
  );
}
