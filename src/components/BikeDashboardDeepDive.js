import localFont from "next/font/local";
import "./BikeDashboardDeepDive.css";

// BIKE DASHBOARD DESIGN, DEEP DIVE renderer, approved by Sukhman 2026-12-17.
// References: XYRON (Behance 257871759) for the layout, Alfa Romeo Instrument
// Cluster Concept (Behance 260000975) for the dial close-ups. Each project's
// Deep Dive has its own reference and renderer (see projects/[slug]/full).
// The markup lives in src > lib > bikeDashboardLongCaseStudy.js (generated
// from the approved previews); styles in BikeDashboardDeepDive.css, scoped
// under .bkdd. Display face Michroma, body Inter, accent #CC0000.

const inter = localFont({ src: "../fonts/inter-latin-wght-normal.woff2", weight: "100 900", display: "swap", variable: "--f-inter" });
const michroma = localFont({ src: "../fonts/michroma-latin-400-normal.woff2", weight: "400", display: "swap", variable: "--f-mich" });

export default function BikeDashboardDeepDive({ data }) {
  return (
    <div className={`bkdd ${inter.variable} ${michroma.variable}`}>
      {data.sections.map((s) => (
        <div key={s.id} id={`dd-${s.id}`} dangerouslySetInnerHTML={{ __html: s.html }} />
      ))}
    </div>
  );
}
