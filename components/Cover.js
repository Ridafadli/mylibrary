import Image from "next/image";

export default function Cover({ book, priority = false }) {
  if (book.cover) {
    return (
      <Image
        className="cover"
        src={book.cover}
        alt={`غلاف كتاب ${book.title}`}
        width={600}
        height={800}
        priority={priority}
        sizes="(max-width: 760px) 280px, 340px"
      />
    );
  }
  return (
    <div className="cover-auto" role="img" aria-label={`غلاف كتاب ${book.title}`}>
      {book.title}
    </div>
  );
}
