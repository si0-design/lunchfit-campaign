"use client";

import { type CSSProperties, useState, useSyncExternalStore } from "react";
import { campaign } from "@/content/campaign";
import { type SampleBook, sampleBooks } from "@/content/sample-books";
import "@/styles/shelf.css";

const SMALL_SCREEN = "(max-width:820px)";
const MOBILE_BOOKS = 13; // styles/shelf.css의 nth-child(n + 14)와 같은 기준

function subscribe(onChange: () => void) {
  const query = window.matchMedia(SMALL_SCREEN);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useSmallScreen() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(SMALL_SCREEN).matches,
    () => false,
  );
}

export default function BookShelf() {
  const copy = campaign.shelf;
  const [byRating, setByRating] = useState(true);
  const [byPrice, setByPrice] = useState(true);
  const small = useSmallScreen();

  const matches = (book: SampleBook) => (!byRating || book.rating >= 4) && (!byPrice || book.price <= 20000);

  const shown = small ? sampleBooks.slice(0, MOBILE_BOOKS) : sampleBooks;
  const picks = shown.filter(matches).sort((a, b) => b.rating - a.rating || a.price - b.price);

  return (
    <section className="shelf" aria-label={copy.label}>
      <p>{copy.intro}</p>
      <div className="filters" role="group" aria-label={copy.filterLabel}>
        <button type="button" aria-pressed={byRating} onClick={() => setByRating(!byRating)}>
          {copy.filterRating}
        </button>
        <button type="button" aria-pressed={byPrice} onClick={() => setByPrice(!byPrice)}>
          {copy.filterPrice}
        </button>
        <output aria-live="polite">{`${shown.length}권 중 ${picks.length}권`}</output>
      </div>
      <div className="books" aria-hidden="true">
        {sampleBooks.map((book) => (
          <div
            key={book.title}
            className={matches(book) ? "book on" : "book"}
            style={{ height: `${book.height}%`, "--c": book.color } as CSSProperties}
          >
            <span>{book.title}</span>
          </div>
        ))}
      </div>
      <ul className="picks">
        {picks.slice(0, small ? 4 : 5).map((book) => (
          <li key={book.title}>
            <b>{book.title}</b>
            <span>{`평점 ${book.rating.toFixed(1)}, ${book.price.toLocaleString("ko-KR")}원`}</span>
          </li>
        ))}
      </ul>
      <p className="example">{copy.disclaimer}</p>
    </section>
  );
}
