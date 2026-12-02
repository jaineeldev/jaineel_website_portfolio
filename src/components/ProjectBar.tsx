import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

/**
 * The home page's slim bar, always shown on a project page (the home one waits for the hero to scroll away).
 * Named so the page fade (globals.css) leaves it in place while the content changes beneath it.
 */
export default function ProjectBar() {
  return (
    <header className="hbar on" style={{ viewTransitionName: "site-header" }}>
      <div className="wrap hbar-in">
        <strong>
          <Link href="/" className="hul">
            Jaineel Khatri
          </Link>
        </strong>
        <nav aria-label="Sections">
          <Link className="hul" href="/#work">
            Work
          </Link>
          <Link className="hul wide" href="/#security">
            Security
          </Link>
          <a className="hul" href="#contact">
            Contact
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
