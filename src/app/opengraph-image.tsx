import { ImageResponse } from "next/og";
import { blimo, hawthorne, velo } from "@/lib/og/assets";
import { MASCOT_BODY, MASCOT_COLOURS, MASCOT_EYES, MASCOT_VIEWBOX } from "@/lib/mascot";

export const alt =
  "Jaineel Khatri. Student, developer, cybersecurity. Brisbane. With screenshots of Blimo, Velo and the Hawthorne Corner Store site.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// No User-Agent on purpose: Google then answers with one complete TrueType file, which is what the
// image renderer reads. A browser's User-Agent gets split subsets (and WOFF2), so the first file found
// lacks the Latin letters and the text falls back to a default font.
async function loadGoogleFont(family: string, weight: number): Promise<ArrayBuffer> {
  const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&display=swap`;
  const css = await (await fetch(cssUrl)).text();
  const match = css.match(/src: url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\) format\('truetype'\)/);
  if (!match) throw new Error(`Font not found: ${family} ${weight}`);
  return await (await fetch(match[1])).arrayBuffer();
}

// The site's dark tokens (globals.css). The cyan stays the mascot's own.
const GROUND = "#0a0a0a";
const FG = "#e6e6e3";
const MUTED = "#a3a3a3";

// The captures are real crops of the projects, kept as data URIs by scripts/make-og-assets.mjs.

// Fixed layout, in px on the 1200 x 630 card: a column of three frames on the right that runs off the top and
// bottom edges, so it reads as a glimpse of more work. Blimo, the best-finished, sits whole in the middle.
const FRAME = { x: 748, width: 380, height: 238 };
// 18 px between frames; the middle one is centred on the card (315 - 119 = 196).
const FRAME_TOPS = [-60, 196, 452];

export default async function Image() {
  const [hanken, unbounded, geistMono] = await Promise.all([
    loadGoogleFont("Hanken Grotesk", 500),
    loadGoogleFont("Unbounded", 900),
    loadGoogleFont("Geist Mono", 500),
  ]);

  const frames = [
    { src: velo, top: FRAME_TOPS[0] },
    { src: blimo, top: FRAME_TOPS[1] },
    { src: hawthorne, top: FRAME_TOPS[2] },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: GROUND,
          color: FG,
          fontFamily: "Hanken Grotesk",
          display: "flex",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {frames.map((f) => (
          <div
            key={f.top}
            style={{
              position: "absolute",
              left: FRAME.x,
              top: f.top,
              width: FRAME.width,
              height: FRAME.height,
              display: "flex",
              border: "1px solid rgba(230, 230, 227, 0.16)",
              background: "#151515",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={f.src} width={FRAME.width - 2} height={FRAME.height - 2} style={{ objectFit: "cover" }} />
          </div>
        ))}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            // Ends 72 px before the frames, so the role line fits on one row.
            width: 676,
            height: "100%",
            padding: "72px 0 64px 72px",
          }}
        >
          <svg width="84" height="84" viewBox={MASCOT_VIEWBOX}>
            <path fill={MASCOT_COLOURS.body} d={MASCOT_BODY} />
            {MASCOT_EYES.map((e) => (
              <ellipse key={e.cx} {...e} fill={MASCOT_COLOURS.eyes} />
            ))}
          </svg>

          <div style={{ display: "flex", flex: 1 }} />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Unbounded",
              fontSize: 86,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              color: FG,
            }}
          >
            <span>Jaineel</span>
            <span>Khatri</span>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 32,
              fontSize: 36,
              fontWeight: 500,
              letterSpacing: "-0.015em",
              whiteSpace: "nowrap",
              lineHeight: 1.2,
              color: MUTED,
            }}
          >
            Student · Developer · Cybersecurity
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 52,
              fontFamily: "Geist Mono",
              fontSize: 17,
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: MUTED,
            }}
          >
            jaineel.dev · Brisbane
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Hanken Grotesk", data: hanken, weight: 500, style: "normal" },
        { name: "Unbounded", data: unbounded, weight: 900, style: "normal" },
        { name: "Geist Mono", data: geistMono, weight: 500, style: "normal" },
      ],
    },
  );
}
