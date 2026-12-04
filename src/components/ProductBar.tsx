import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

type Props = {
  name: string;
  /** The product's mark, drawn beside its name. */
  mark: React.ReactNode;
  /** Links to the page's own sections. Hidden on a phone, where only the call to action stays. */
  links: { href: string; label: string }[];
  /** The one thing the page wants you to do, always in reach. */
  cta: { href: string; label: string; external?: boolean };
};

/** A product page's own bar (product.css): the product, not the portfolio, with its download always in reach. */
export default function ProductBar({ name, mark, links, cta }: Props) {
  return (
    <header className="pbar">
      <div className="wrap pbar-in">
        <div className="pwhere">
          {/* The way back to the main site, kept small so the product stays the subject. */}
          <Link href="/" className="home hul" aria-label="Back to jaineel.dev">
            <span aria-hidden>←</span>
            <span className="home-word">jaineel.dev</span>
          </Link>
          <a href="#top" className="brand" aria-label={`${name}, back to the top`}>
            <span className="bm" aria-hidden>
              {mark}
            </span>
            {name}
          </a>
        </div>
        <nav aria-label={name}>
          {links.map((l) => (
            <a key={l.href} className="hul" href={l.href}>
              {l.label}
            </a>
          ))}
          <ThemeToggle />
          {cta.external ? (
            <a className="btn main" href={cta.href} target="_blank" rel="noopener noreferrer">
              {cta.label} <span className="arw-u" aria-hidden>↗</span>
            </a>
          ) : (
            <Link className="btn main" href={cta.href}>
              {cta.label}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
