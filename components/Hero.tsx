import Link from "next/link";
import { campaign } from "@/content/campaign";
import "@/styles/hero.css";

export default function Hero() {
  const { brand, cta, hero } = campaign;
  const [first, second] = hero.titleLines;

  return (
    <header className="hero glow">
      <div className="frame">
        <picture>
          <source media="(max-width:820px)" srcSet="/images/hero-mobile.webp" />
          <img src="/images/hero-desktop.webp" alt={hero.imageAlt} fetchPriority="high" />
        </picture>
        <div className="top">
          <span className="brand">{brand}</span>
          <Link href="/apply">{cta}</Link>
        </div>
        <h1>
          <span>{first}</span> <span>{second}</span>
        </h1>
        <div className="rule" />
        <div className="foot">
          <p>{hero.note}</p>
          <a className="down" href="#pain" aria-label={hero.scrollLabel}>
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              aria-hidden="true"
            >
              <path d="M11 3v16M5 13l6 6 6-6" />
            </svg>
          </a>
          <div>
            <p>{hero.description}</p>
            <Link className="btn" href="/apply">
              {cta}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
