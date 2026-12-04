import Link from "next/link";
import Clock from "@/components/Clock";
import GamePlaying from "@/components/GamePlaying";
import NowPlaying from "@/components/NowPlaying";
import ThemeToggle from "@/components/ThemeToggle";
import "@/app/home.css";

const RESUME = "/resume/Jaineel_Khatri_Resume.pdf";

const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * The home page opening, exactly one viewport high on desktop: the name stands up the left edge, the headline,
 * introduction and the project being built sit beside it, with the Spotify and Steam lines under the buttons.
 * Layout and scale live in home.css. The name is decorative (aria-hidden); the <h1> beside it says it for everyone.
 */
export default function Hero() {
  return (
    <section className="hero has-preloader" id="top" aria-label="Introduction">
      <div className="padx hero-top fade" style={{ "--d": "0ms" } as React.CSSProperties}>
        <span className="clk">
          <Clock />
        </span>
        <nav className="toplinks" aria-label="Profiles">
          <a className="ul" href="https://github.com/jaineeldev" {...EXTERNAL}>
            GitHub <span className="arr">↗</span>
          </a>
          <a className="ul" href="https://linkedin.com/in/jaineel-khatri" {...EXTERNAL}>
            LinkedIn <span className="arr">↗</span>
          </a>
          <a className="ul" href={RESUME} {...EXTERNAL}>
            Résumé <span className="arr">↗</span>
          </a>
          <a className="ul" href="https://github.com/sponsors/jaineeldev" {...EXTERNAL}>
            Sponsor <span className="arr">↗</span>
          </a>
        </nav>
        <ThemeToggle />
      </div>

      <h1 className="sr-only">Jaineel Khatri</h1>
      <div className="padx sstage">
        <div className="spine" aria-hidden="true">
          <span className="col" style={{ "--i": 0 } as React.CSSProperties}>
            Jaineel
          </span>
          <span className="col" style={{ "--i": 1 } as React.CSSProperties}>
            Khatri
          </span>
        </div>

        <div className="scopy">
          <p className="sbig">
            <span className="line">
              <span style={{ "--i": 0, "--d": "550ms" } as React.CSSProperties}>I build software people can use,</span>
            </span>{" "}
            <span className="line">
              <span style={{ "--i": 1, "--d": "550ms" } as React.CSSProperties}>and I think about how it breaks.</span>
            </span>
          </p>

          <div className="cols band">
            <p className="who fade" style={{ "--d": "850ms" } as React.CSSProperties}>
              I’m a Brisbane developer drawn to software engineering, developer tooling and security. I like making
              things that save people time, and I’m heading to QUT for a Bachelor of IT in 2027.
            </p>
            <div className="side fade" style={{ "--d": "950ms" } as React.CSSProperties}>
              <p className="avail">
                <i className="dot" aria-hidden="true" />
                Available for part-time software and IT roles
              </p>
              <div className="acts">
                <a className="btn main" href="#work">
                  Explore my work <span className="arr">↗</span>
                </a>
                <a className="tlink" href="#contact">
                  Get in touch <span className="arr">↗</span>
                </a>
              </div>
              {/* Only while something is playing. Both rows are always there, so the page doesn't move. */}
              <div className="presence fade" style={{ "--d": "1150ms" } as React.CSSProperties}>
                <NowPlaying />
                <GamePlaying />
              </div>
            </div>
          </div>

          <aside className="feature fade" style={{ "--d": "1250ms" } as React.CSSProperties} aria-label="Currently building">
            <div className="fhead">
              <span className="label">Currently building</span>
            </div>
            <div className="cols">
              <Link className="ftitle ul" href="/afterred">
                AfterRed <span className="arr">↗</span>
              </Link>
              <div className="fdesc">
                <p>Find recurring CI failures without debugging the same problem twice.</p>
                <p className="fstat">
                  <span>
                    <b>Command-line check</b> works today
                  </span>
                  <span>
                    <b>Desktop app</b> in development
                  </span>
                </p>
                <a
                  className="tlink"
                  href="https://github.com/jaineeldev/afterred/tree/main/cli#readme"
                  {...EXTERNAL}
                >
                  Run the check <span className="arr">↗</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <a
        className="scroll fade"
        style={{ "--d": "2000ms" } as React.CSSProperties}
        href="#work"
        aria-label="Scroll to the work"
      >
        Scroll
      </a>
    </section>
  );
}
