import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

const books = {
  "unveiling-esptech": {
    title: "Unveiling ESPTech",
    subtitle: "By Shane Churchill · 202-page book · Two preserved editions",
    file: "/catalog/books/unveiling-esptech/unveiling-esptech-reading-edition.pdf",
    editions: [
      { label: "Standard reading edition · 202 pages", file: "/catalog/books/unveiling-esptech/unveiling-esptech-reading-edition.pdf" },
      { label: "Print-ready edition · 200 pages", file: "/catalog/books/unveiling-esptech/unveiling-esptech-print-ready.pdf" },
    ],
  },
  "the-threshold-of-conscious-evolution": {
    title: "The Threshold of Conscious Evolution",
    subtitle: "Revised publication edition · 112 pages · by Shane Churchill",
    file: "/catalog/books/the-threshold-of-conscious-evolution.pdf",
    editions: [
      { label: "Revised publication edition · 112 pages", file: "/catalog/books/the-threshold-of-conscious-evolution.pdf" },
      { label: "Original reading edition · 200 pages", file: "/catalog/books/the-threshold-of-conscious-evolution-original-reading-edition.pdf" },
    ],
  },
  "how-to-become-an-icelandic-warlock-in-30-days": {
    title: "How to Become an Icelandic Warlock in 30 Days",
    subtitle: "Ultimate expanded edition · 154 pages · by Jack Camel",
    file: "/catalog/books/how-to-become-an-icelandic-warlock-expanded-154p.pdf",
    editions: [{ label: "Ultimate expanded edition", file: "/catalog/books/how-to-become-an-icelandic-warlock-expanded-154p.pdf" }],
  },
  aetherforge: {
    title: "The Aetherforge",
    subtitle: "Four preserved manuscript editions",
    file: "/catalog/books/aetherforge/aetherforge-edition-01.pdf",
    editions: [
      { label: "Edition 01 · 33 pages", file: "/catalog/books/aetherforge/aetherforge-edition-01.pdf" },
      { label: "Edition 02 · 36 pages", file: "/catalog/books/aetherforge/aetherforge-edition-02.pdf" },
      { label: "Edition 03 · 17 pages", file: "/catalog/books/aetherforge/aetherforge-edition-03.pdf" },
      { label: "Edition 04 · 21 pages", file: "/catalog/books/aetherforge/aetherforge-edition-04.pdf" },
    ],
  },
} as const;

type BookSlug = keyof typeof books;

export const Route = createFileRoute("/read/$slug")({
  head: ({ params }) => ({ meta: [{ title: `${books[params.slug as BookSlug]?.title ?? "Book reader"} | MycoMind Library` }] }),
  component: BookReaderPage,
});

function BookReaderPage() {
  const { slug } = Route.useParams();
  const book = books[slug as BookSlug];
  const [edition, setEdition] = useState<string>(book?.editions[0].file ?? "");
  if (!book) return <main className="book-reader-page"><p>That book is not in the reading room.</p><Link to="/collections">Return to the library</Link></main>;
  return (
    <main className="book-reader-page">
      <header className="book-reader-topbar">
        <Link to="/" className="brand"><span className="brand-mark">M</span><span>MYCO<span className="brand-light">MIND</span></span></Link>
        <Link to="/collections">← Back to library</Link>
      </header>
      <section className="book-reader-heading">
        <p className="collection-eyebrow">MYCOMIND LIBRARY / READING ROOM</p>
        <h1>{book.title}</h1>
        <p>{book.subtitle}</p>
        {book.editions.length > 1 && <label className="edition-picker">MANUSCRIPT EDITION <select value={edition} onChange={(event) => setEdition(event.target.value)}>{book.editions.map((item) => <option key={item.file} value={item.file}>{item.label}</option>)}</select></label>}
        <div className="reader-actions"><a className="reader-download" href={edition} target="_blank" rel="noreferrer">Open PDF in new tab ↗</a><a className="reader-download" href={edition} download>Download edition ↓</a></div>
      </section>
      <section className="book-reader-frame" aria-label={`Reading ${book.title}`}>
        <iframe key={edition} src={`${edition}#view=FitH`} title={`Read ${book.title}`} />
      </section>
      <footer className="book-reader-footer"><span>MYCOMIND · PRIVATE WORKSHOP LIBRARY</span><Link to="/collections">Browse more books & products ↗</Link></footer>
    </main>
  );
}
