// Projects and research shown on the site.
//
// Links (decision 2026-09-29, Sukhman): the internal /projects/<slug> and
// /research/<slug> pages stay UNLINKED until their case-study content is
// written. Every card's CTA (and every homepage Research row) still goes to
// `externalUrl`: the Behance case study, live prototype or full research
// website. To switch an item's page on later, delete its `externalUrl`
// line; ProjectRow.js / ResearchRow.js then link to the internal page.
//
// Cover images (coverSet, below) show on all pages already, including the
// unlinked internal pages, so they are ready when those pages go live.
//
// The detail-page fields (intro/infoFields/brief/sections, via
// buildDetailFields below) are still DUMMY Lorem ipsum. Replace them with
// real case-study content before switching the pages on.
// Drive Wise is the first real one (2026-10-04): its content lives in
// src > lib > driveWiseCaseStudy.js.
//
// DESCRIPTION RULES (2026-09-25, Sukhman):
//   - description     = the opening of the sentence. Must fit ONE line on a
//                       desktop screen. The site adds ".." after it when the
//                       row is collapsed, so don't end it with punctuation.
//   - descriptionMore = the continuation, shown only when expanded (and on
//                       the /projects and /research listing pages). It picks
//                       up exactly where description stops, so start it with
//                       ", " / ". " / ": " / " " as the sentence needs.
//   - No em dashes anywhere in site copy (use a comma, colon or full stop).
//   - Descriptions are about the product only: no Behance, no live/hosted
//     status. Expanded (description + descriptionMore) fits 2 lines on a
//     laptop/desktop screen.
//   - Research items also have `summary`: ONE complete sentence that fits
//     one line on desktop, shown in the homepage Research list (no ".."
//     there on desktop). No participant counts in research copy; those
//     belong on the research's own page.
//
// featured: true marks the 4 projects shown on the homepage's "Projects"
// section (ProjectsSection.js does `projects.filter(p => p.featured).slice(0,4)`).
// Interactive Playkit, Bike Dashboard and UN SDGs sit on the /projects
// listing page only, not the homepage (My Alumnus replaced the Playkit on
// the homepage on 2026-10-10).
// Homepage order since 2026-11-11 (Sukhman): Swiggy Agent Desk, Drive Wise,
// BINA, My Alumnus. MyJio left the homepage and stays on /projects. The
// array order is the order on both pages, and `index` follows it.
import { driveWiseCaseStudy, PROTOTYPE as DRIVE_WISE_PROTOTYPE, RESEARCH_SITE as DRIVE_WISE_RESEARCH_SITE } from "./driveWiseCaseStudy";
import { driveWiseShortCaseStudy } from "./driveWiseShortCaseStudy";
import { driveWiseLongCaseStudy } from "./driveWiseLongCaseStudy";
import { binaCaseStudy } from "./binaCaseStudy";
import { binaLongCaseStudy } from "./binaLongCaseStudy";
import { binaShortCaseStudy } from "./binaShortCaseStudy";
import { unSdgsCaseStudy } from "./unSdgsCaseStudy";
import { unSdgsShortCaseStudy } from "./unSdgsShortCaseStudy";
import { unSdgsLongCaseStudy } from "./unSdgsLongCaseStudy";
import { myjioCaseStudy } from "./myjioCaseStudy";
import { myjioShortCaseStudy } from "./myjioShortCaseStudy";
import { myjioLongCaseStudy, PROTOTYPE as MYJIO_PROTOTYPE } from "./myjioLongCaseStudy";
import { myAlumnusCaseStudy } from "./myAlumnusCaseStudy";
import { myAlumnusShortCaseStudy } from "./myAlumnusShortCaseStudy";
import { myAlumnusLongCaseStudy } from "./myAlumnusLongCaseStudy";
import { swiggyCaseStudy } from "./swiggyCaseStudy";
import { swiggyShortCaseStudy, HANDBOOK as SWIGGY_HANDBOOK } from "./swiggyShortCaseStudy";
import { bikeDashboardCaseStudy } from "./bikeDashboardCaseStudy";
import { bikeDashboardShortCaseStudy, RESEARCH_SITE as BIKE_DASHBOARD_RESEARCH_SITE } from "./bikeDashboardShortCaseStudy";
import { bikeDashboardLongCaseStudy, SIMULATOR as BIKE_DASHBOARD_SIMULATOR } from "./bikeDashboardLongCaseStudy";
import { swiggyLongCaseStudy } from "./swiggyLongCaseStudy";
 
// `industry` (Sukhman, 2026-10-07): shown in grey after the project name in
// the previous/next rows at the end of case study pages (ProjectPager.js).
// Matches each case study's Discipline where one exists.
export const projects = [
  {
    // Swiggy Agent Desk (added 2026-11-10, Sukhman). Self-initiated concept,
    // not affiliated with Swiggy. Highlights and Deep Dive; the Deep Dive
    // (13 chapters) went live with it on 2026-11-11.
    slug: "swiggy-agent-desk",
    index: "01",
    title: "Swiggy Agent Desk",
    description:
      "A decision-support screen for Swiggy's escalation agents, built around policy checks rather than verdicts",
    descriptionMore:
      ", with each party's history in one format and every rule tagged by where it came from. Coded as a working prototype.",
    tag: "Enterprise SaaS · Decision Support",
    industry: "Enterprise SaaS",
    ctaLabel: "View Project",
    ...coverSet("swiggy-agent-desk"),
    // featured: true since 2026-11-11 (Sukhman): first on the homepage and
    // the projects page.
    featured: true,
    // Top block: src > lib > swiggyCaseStudy.js. Highlights (5 steps):
    // src > lib > swiggyShortCaseStudy.js, visuals in SwiggyVisuals.js.
    ...swiggyCaseStudy,
    sections: swiggyShortCaseStudy.sections,
    endLinks: swiggyShortCaseStudy.endLinks,
    // /full shows the 13-chapter Deep Dive (src > lib > swiggyLongCaseStudy.js).
    long: swiggyLongCaseStudy,
    // Left panel, in this order (Sukhman, 2026-11-10): Handbook first, then
    // the prototype once hosted, then the Full Case-study once built.
    panelLinks: [
      { label: "Agent Desk Handbook", href: SWIGGY_HANDBOOK, external: true },
      { label: "View Full Case-study", href: "/projects/swiggy-agent-desk/full" },
    ],
    // Every arrow is the site chevron, right-aligned (approved PNGs).
    chevronLinks: true,
  },
  {
    slug: "drive-wise",
    index: "02",
    // Left-panel links on the project page (2026-10-22, Sukhman): shown
    // under the Contents list as "View Prototype" / "View Research
    // Website" whenever a project has them (src > app > projects > [slug]).
    prototypeLink: DRIVE_WISE_PROTOTYPE.openHref,
    researchLink: DRIVE_WISE_RESEARCH_SITE,
    title: "Drive Wise",
    description:
      "A predictive vehicle-health platform that shows owners their vehicle's real-time condition and forecasts issues before they happen",
    descriptionMore:
      ", so they only pay for necessary maintenance. Backed by a 72-respondent survey and a predictive model of component wear.",
    tag: "Automotive · Predictive Data Product",
    industry: "Automotive",
    ctaLabel: "View Project",
    // externalUrl removed 2026-10-04 (Sukhman): the case study is live, so
    // "View Project" now opens /projects/drive-wise instead of Behance.
    // Behance: https://www.behance.net/gallery/249663175/Drive-Wise-Know-your-vehicle-before-it-fails
    // Cover images: see coverSet() below (3 designed images per item).
    ...coverSet("drive-wise"),
    featured: true,
    // Case-study page content (final, 2026-10-04): every field below the
    // hero image lives in src > lib > driveWiseCaseStudy.js.
    ...driveWiseCaseStudy,
    // Two formats (Sukhman, 2026-10-05): /projects/drive-wise shows the
    // short 5-step case study (src > lib > driveWiseShortCaseStudy.js) and
    // ends with a link to the full 13-stage one, now on
    // /projects/drive-wise/full (src > app > projects > [slug] > full).
    sections: driveWiseShortCaseStudy.sections,
    endLinks: driveWiseShortCaseStudy.endLinks,
    fullSections: driveWiseCaseStudy.sections,
    // LONG format (Sukhman FINAL 2026-10-06): the 13 chapters in the
    // GeoTab Behance style (src > lib > driveWiseLongCaseStudy.js), shown on
    // /projects/drive-wise/full in place of fullSections.
    long: driveWiseLongCaseStudy,
  },
  {
    slug: "intelligent-waste-disposal-system",
    index: "03",
    title: "Intelligent Waste Disposal System",
    description:
      "A sensor-based autonomous waste bin that combines perception, decision logic and interactive feedback to encourage responsible disposal",
    descriptionMore:
      ", with corrective, non-aggressive Hindi voice responses. Built and tested as a working prototype in a real classroom.",
    tag: "Physical Computing · Embedded AI",
    industry: "Waste Management",
    ctaLabel: "View Project",
    // externalUrl removed 2026-10-05 (Sukhman): the case study is live, so
    // "View Project" now opens /projects/intelligent-waste-disposal-system.
    // Behance: https://www.behance.net/gallery/249605447/Intelligent-Waste-Disposal-System
    ...coverSet("intelligent-waste-disposal-system"),
    featured: true,
    // Case-study page content (final, 2026-10-05): every field below the
    // hero image lives in src > lib > binaCaseStudy.js. Live (linked)
    // since 2026-10-05.
    ...binaCaseStudy,
    // Highlights + Deep Dive (2026-10-07, claude/bina/highlights-deep-dive-plan.md):
    // this page shows the 5-step Highlights (src > lib > binaShortCaseStudy.js);
    // /full shows the 13-chapter Deep Dive (src > lib > binaLongCaseStudy.js).
    sections: binaShortCaseStudy.sections,
    endLinks: binaShortCaseStudy.endLinks,
    long: binaLongCaseStudy,
  },
  {
    // My Alumnus (added 2026-10-10, Sukhman): homepage row 04, in place of
    // Interactive Playkit for Kids (decision D14, case-study/phase1-data-audit.md).
    // Covers: Figma section "for Claude" (node 519:992), frames 575:635 (Home),
    // 575:638 (Projects) and 575:632 (Individual), exported at 2x as JPEG.
    // The Highlights page is not written yet, so "View Project" opens the live
    // demo for now (same pattern as the other unlinked items above). When the
    // Highlights go live, delete externalUrl and add the case-study fields.
    slug: "my-alumnus",
    index: "04",
    title: "My Alumnus",
    description:
      "A campus-gate verification product that lets a university guard confirm a returning alumnus by name",
    descriptionMore:
      " against the university's own record, with a timed path to a decision for every unclear case. Designed, built and running as a working app.",
    tag: "Campus Access · SaaS",
    industry: "SaaS",
    ctaLabel: "View Project",
    // externalUrl removed 2026-10-10 (Sukhman): the Highlights are live, so
    // "View Project" opens /projects/my-alumnus. The live demo
    // (https://myalumnus.vercel.app) is linked from step 4 and the end links.
    // Restored 2026-10-19: the 15 Oct timeline upload carried an older
    // data.js that had brought externalUrl back and unhooked the case study.
    ...coverSet("my-alumnus"),
    featured: true,
    // Top block: src > lib > myAlumnusCaseStudy.js. Highlights (5 steps):
    // src > lib > myAlumnusShortCaseStudy.js. Deep Dive (13 chapters, 2026-10-10):
    // src > lib > myAlumnusLongCaseStudy.js on /projects/my-alumnus/full.
    ...myAlumnusCaseStudy,
    sections: myAlumnusShortCaseStudy.sections,
    endLinks: myAlumnusShortCaseStudy.endLinks,
    long: myAlumnusLongCaseStudy,
  },
  {
    slug: "myjio-customer-assistance",
    index: "05",
    prototypeLink: MYJIO_PROTOTYPE,
    title: "MyJio Customer Assistance",
    description:
      "An AI customer-assistance chatbot concept for Jio's app, built on a \"Keyword Rulebook\"",
    descriptionMore:
      ": a taxonomy of customer phrases by issue, action and emotion, paired with a live emotion slider in the chat.",
    tag: "Conversational AI",
    // Telecom (Sukhman, 2026-10-07): matches the case study's Discipline.
    industry: "Telecom",
    ctaLabel: "View Project",
    // externalUrl removed 2026-10-08 (Sukhman): the Highlights are live, so
    // "View Project" now opens /projects/myjio-customer-assistance.
    // Behance: https://www.behance.net/gallery/249662667/MyJio-Customer-Assistance
    ...coverSet("myjio-customer-assistance"),
    // featured: false since 2026-11-11 (Sukhman): Swiggy Agent Desk took a
    // homepage place. It stays on the /projects listing page.
    featured: false,
    // Top block: src > lib > myjioCaseStudy.js. Highlights (5 steps):
    // src > lib > myjioShortCaseStudy.js. Deep Dive (13 chapters, 2026-10-09):
    // src > lib > myjioLongCaseStudy.js on /projects/myjio-customer-assistance/full.
    ...myjioCaseStudy,
    sections: myjioShortCaseStudy.sections,
    endLinks: myjioShortCaseStudy.endLinks,
    long: myjioLongCaseStudy,
  },
  {
    slug: "un-sdgs",
    index: "06",
    title: "UN Sustainable Development Goals",
    description:
      "An interactive infographic series visualizing progress across the UN Sustainable Development Goals",
    descriptionMore:
      ", designed in Figma with a \"See where your country stands\" drill-down explorer.",
    tag: "Data Visualization · Civic",
    industry: "Sustainability",
    ctaLabel: "View Project",
    // externalUrl removed 2026-10-09 (Sukhman): the Highlights are live, so
    // "View Project" opens /projects/un-sdgs. The live site
    // (https://un-sdgs.vercel.app, repo sukhman0402/un-sdgs) is linked from
    // step 4 and the end links.
    ...coverSet("un-sdgs"),
    featured: false,
    // Top block: src > lib > unSdgsCaseStudy.js. Highlights (5 steps):
    // src > lib > unSdgsShortCaseStudy.js. Deep Dive (13 chapters, 2026-10-10):
    // src > lib > unSdgsLongCaseStudy.js on /projects/un-sdgs/full.
    ...unSdgsCaseStudy,
    sections: unSdgsShortCaseStudy.sections,
    endLinks: unSdgsShortCaseStudy.endLinks,
    long: unSdgsLongCaseStudy,
  },
  {
    slug: "interactive-playkit-for-kids",
    index: "07",
    title: "Interactive Playkit for Kids",
    description:
      "A physical + digital play kit for children that combines tactile pieces with story-driven digital interaction",
    descriptionMore:
      ", bridging physical and digital play. Co-designed for the \"Human Factors in Interaction Design\" module.",
    tag: "Children's Phygital Play",
    ctaLabel: "View Project",
    externalUrl:
      "https://www.behance.net/gallery/255115915/Play-Trail-Interactive-Game-Design",
    ...coverSet("interactive-playkit-for-kids"),
    // featured: false since 2026-10-10: My Alumnus took its homepage place
    // (D14). It stays on the /projects listing page.
    featured: false,
    ...buildDetailFields(6),
  },
  {
    slug: "bike-dashboard-design",
    index: "08",
    title: "Bike Dashboard Design",
    description:
      "A redesigned motorcycle instrument-cluster UI focused on rider readability and cognitive load in motion",
    descriptionMore:
      ", built on a 194-rider survey and the AIS-071 and ISO 6727 tell-tale standards, with a coded simulator of the final screen.",
    tag: "Automotive HMI",
    industry: "Automotive",
    ctaLabel: "View Project",
    // externalUrl removed 2026-12-17 (Sukhman): the Highlights are live, so
    // "View Project" opens /projects/bike-dashboard-design.
    // Behance: https://www.behance.net/gallery/249666485/Bike-Dashboard-Design
    // Left-panel link to the survey analysis site (own repo
    // sukhman0402/bike-dashboard-research on Vercel).
    // "View Prototype" opens the coded Road-screen simulator (own repo
    // sukhman0402/bike-dashboard-sim on Vercel, 2026-12-17).
    prototypeLink: BIKE_DASHBOARD_SIMULATOR,
    researchLink: BIKE_DASHBOARD_RESEARCH_SITE,
    ...coverSet("bike-dashboard-design"),
    featured: false,
    // Top block: src > lib > bikeDashboardCaseStudy.js. Highlights (5 steps):
    // src > lib > bikeDashboardShortCaseStudy.js.
    ...bikeDashboardCaseStudy,
    sections: bikeDashboardShortCaseStudy.sections,
    endLinks: bikeDashboardShortCaseStudy.endLinks,
    // Deep Dive (13 chapters): src > lib > bikeDashboardLongCaseStudy.js on
    // /projects/bike-dashboard-design/full.
    long: bikeDashboardLongCaseStudy,
    // Every arrow is the site chevron, right-aligned (as on Swiggy).
    chevronLinks: true,
  },
];
 
// research items — see ProjectRow.js for how comingSoon items render (no
// clickable CTA, "Coming Soon" tag) vs. items with a real externalUrl.
// 2 of these are still pending real content/links from Sukhman as of
// 2026-09-16 — see the comingSoon items below.
export const research = [
  {
    slug: "canteen-queue-management",
    index: "01",
    title: "Canteen Queue Management",
    // summary = the homepage Research list's one-liner (complete, no ".." on
    // desktop, so it must fit one line at 1280px+). See ResearchRow.js.
    summary:
      "A team study of lunch-hour queues across five campus canteens, and whether a queue system could fix them.",
    description:
      "A team crowd-analysis study of lunch-hour queues across five campus canteens",
    descriptionMore:
      ", measuring how long students wait, how it feels, what it costs them and whether a queue system could fix it.",
    tag: "Service Design",
    ctaLabel: "View Project",
    externalUrl: "https://zaletic.github.io/Canteen-Crowd-Analysis/",
    ...coverSet("canteen-queue-management"),
    comingSoon: false,
    ...buildDetailFields(3),
  },
  {
    slug: "drive-wise-research",
    index: "02",
    title: "Drive Wise: Research Analysis",
    // summary = the homepage Research list's one-liner (complete, no ".." on
    // desktop, so it must fit one line at 1280px+). See ResearchRow.js.
    summary:
      "The primary research behind Drive Wise, from owner surveys and empathy mapping to its predictive-logic model.",
    description:
      "The primary research behind Drive Wise: a survey of vehicle owners, empathy mapping",
    descriptionMore:
      ", and a Signal → Need → Opportunity → Feature synthesis that shaped the platform's predictive-logic model.",
    tag: "Automotive · UX Research",
    ctaLabel: "View Project",
    // Not hosted elsewhere yet — served directly from this site as a
    // static file (public/research/drive-wise-research-site.html), copied
    // from Sukhman's local drive-wise-research-site_2.html (2026-09-16).
    externalUrl: "/research/drive-wise-research-site.html",
    ...coverSet("drive-wise-research"),
    comingSoon: false,
    ...buildDetailFields(3),
  },
  {
    slug: "physiotherapy-research-website",
    index: "03",
    title: "Physiotherapy Research Website",
    // summary = the homepage Research list's one-liner (complete, no ".." on
    // desktop, so it must fit one line at 1280px+). See ResearchRow.js.
    summary:
      "A body-region analysis of pediatric trauma in India, to decide where a physiotherapy product should focus.",
    description:
      "A body-region analysis for a pediatric physiotherapy product, finding which region needs design intervention most",
    descriptionMore:
      " in severe pediatric trauma in India, using TITCO-I and South India cohort data and physiotherapist interviews.",
    tag: "Health-Tech · UX Research",
    ctaLabel: "View Project",
    // Hosted directly on this site as a static file
    // (public/research/physiotherapy-research-website.html), copied from
    // Sukhman's local reality-remix-analysis.html (2026-09-16).
    externalUrl: "/research/physiotherapy-research-website.html",
    ...coverSet("physiotherapy-research-website"),
    comingSoon: false,
    ...buildDetailFields(3),
  },
  {
    slug: "billboards-interactive-communication-systems",
    index: "04",
    title: "Billboards as Interactive Communication Systems",
    // summary = the homepage Research list's one-liner (complete, no ".." on
    // desktop, so it must fit one line at 1280px+). See ResearchRow.js.
    summary:
      "A smart, interactive billboard system that turns passive urban advertising into two-way public communication.",
    description:
      "A smart, interactive billboard system reimagining passive urban advertising as two-way public communication",
    descriptionMore:
      ", grounded in public surveys and Hindi/Hinglish field interviews across Ahmedabad and Gandhinagar.",
    tag: "Service · Urban Design",
    ctaLabel: "View Project",
    externalUrl:
      "https://www.behance.net/gallery/249665017/Billboards-as-Interactive-Communication-Systems",
    ...coverSet("billboards-interactive-communication-systems"),
    comingSoon: false,
    ...buildDetailFields(4, { closingBodyIndex: 1 }),
  },
  {
    slug: "bike-dashboard-research",
    index: "05",
    title: "Bike Dashboard: Survey Analysis",
    // summary = the homepage Research list's one-liner (complete, no ".." on
    // desktop, so it must fit one line at 1280px+). See ResearchRow.js.
    // The homepage shows research.slice(0, 4), so row 05 appears on
    // /research only.
    summary:
      "A survey analysis of what two-wheeler riders check, want and struggle to read on a dashboard.",
    description:
      "A survey analysis for the Bike Dashboard Design project, on what two-wheeler riders check, want and struggle to read",
    descriptionMore:
      " on a dashboard, with interactive charts on reading conditions, feature priorities and group differences.",
    tag: "Automotive · UX Research",
    ctaLabel: "View Project",
    // Standalone research site (own repo sukhman0402/bike-dashboard-research
    // on Vercel). Same URL as BIKE_DASHBOARD_RESEARCH_SITE, the link on the
    // Bike Dashboard project page.
    externalUrl: BIKE_DASHBOARD_RESEARCH_SITE,
    ...coverSet("bike-dashboard-research"),
    comingSoon: false,
    ...buildDetailFields(3),
  },
];
 
// Cover images (2026-09-29, direct instruction): each project / research
// item has THREE images Sukhman designed in Figma (section "for Claude",
// node 519:992), one per place the item appears:
//   - coverHome: the homepage dropdown (1380 x 700 frame)
//   - coverList: the /projects or /research listing page (1380 x 700)
//   - coverPage: the top of the item's own page (1380 x 480)
// Exported from Figma at 2x (2760px wide) as JPEG, stored in
// public > images > projects > <slug> > home.jpg / list.jpg / page.jpg.
// next/image serves smaller, resized copies to each screen automatically.
// To swap an image later: export the Figma frame at 2x and upload it with
// the same file name.
function coverSet(slug) {
  const base = `/images/covers/projects/${slug}`;
  return {
    coverHome: `${base}/home.jpg`,
    coverList: `${base}/list.jpg`,
    coverPage: `${base}/page.jpg`,
  };
}
 
// Shared placeholder builder for the detail-page fields (intro/infoFields/
// brief/sections) — used by BOTH projects and research above. Kept as a
// function so section COUNT and body LENGTH can vary item-to-item. These
// still render dummy Lorem-ipsum content — they only appear on the hidden
// internal /projects/[slug] and /research/[slug] pages, which are out of
// scope for the Paytm shortcut submission (every card's CTA points
// externally instead). Swap for real case-study content when those pages
// actually ship.
function buildDetailFields(sectionCount, { closingBodyIndex } = {}) {
  return {
    introLabel: "Title",
    intro:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
    // Info row order (Sukhman, 2026-10-02): Discipline, Role, Tools, Timeline.
    //   Discipline = the ONE industry the project relates to most (e.g. Automotive).
    //   Role       = the design role that fits the work (e.g. UX Design).
    infoFields: [
      { label: "Discipline", value: "Lorem ipsum" },
      { label: "Role", value: "Lorem ipsum" },
      { label: "Tools Used", value: "Lorem ipsum" },
      { label: "Timeline", value: "Lorem ipsum" },
    ],
    // "The Problem" band below Brief (restored 2026-10-02). Keep it the
    // general, pre-research problem; the evidence-backed problem
    // statement belongs in the Define section further down.
    problemLabel: "The Problem",
    problem:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
    briefLabel: "Brief",
    brief:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.\n\nDonec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu.",
    sections: Array.from({ length: sectionCount }).map((_, i) => {
      const section = {
        id: `section-${i + 1}`,
        tocLabel: "Lorem ipsum",
        heading: `Lorem Ipsum Topic ${i + 1}`,
        body:
          i % 2 === 1
            ? "Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo.\n\nAenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim."
            : "Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo.",
        image: true,
      };
      if (i === closingBodyIndex) {
        section.closingBody =
          "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. AeneanCum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. AeneanCum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.";
      }
      return section;
    }),
  };
}
 
export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}
 
export function getResearchBySlug(slug) {
  return research.find((r) => r.slug === slug);
}
 
// Timeline (Landing Page Section 4.0) — 44 points, final content
// (Sukhman, 2026-10-02), copied from the Google Sheet "Portfolio : Timeline
// Data" via Timeline_Data_Drafts.xlsx. Order = oldest (left) to newest (right).
//
// Fields per point:
//   title       -> bold title (keep to one line, about 37 characters)
//   description -> intro + one standout factor. SAME length band for every
//                  entry: 147 to 165 characters (2 lines on desktop, 4 on
//                  most phones), so the panel never changes shape.
//   tag         -> ONE domain, grey, under the description
//   software    -> right column, top. Every entry should have one; the line
//                  is reserved even when "" so the layout never shifts.
//   link        -> right column, bottom. Either a URL (shown as a short
//                  clickable label, e.g. "Behance ↗") or one status word:
//                  "In Progress..", "Completed" or "Coming Soon". Every entry has one.
//
// x positions follow the Figma spacing rules and must not be hand-edited
// individually: ticks 25px apart inside a year, 65px from the last tick of
// one year to the first tick of the next, year label 51px left of its
// year's first tick. First tick x = 58, last = 1373 (inside the 1380px box).
// Any 44 points across 7 years end at the same 1373, whatever the split.
// Per-year split: 2020: 3, 2021: 2, 2022: 1, 2023: 2, 2024: 6, 2025: 11,
// 2026: 19.
export const timelinePoints = [
  // 2020
  { id: 1, x: 58, cluster: 0,
    logo: "/images/timeline/01-character-sketching.png",
    title: "Character Sketching",
    description: "Character sketches I draw by hand: a habit that keeps my drawing practice alive and still shapes how I sketch ideas on paper before any digital design work.",
    tag: "Illustration", software: "", link: "In Progress.." },
  { id: 2, x: 83, cluster: 0,
    logo: "/images/timeline/02-campion-school-bhopal.png",
    title: "Campion School, Bhopal",
    description: "Completed my 10th and 12th in the science stream at Campion School, Bhopal: the city I grew up in, and the science foundation I still bring to every design.",
    tag: "Education", software: "", link: "Completed" },
  { id: 3, x: 108, cluster: 0,
    logo: "/images/timeline/03-autocad.png",
    title: "AutoCAD",
    description: "AutoCAD was my everyday drafting tool across all five years of my Bachelor of Architecture, used for the plans, sections and drawings behind every studio project.",
    tag: "Architecture", software: "AutoCAD", link: "Completed" },
  // 2021
  { id: 4, x: 173, cluster: 1,
    logo: "/images/timeline/04-bharat-bhavan-visit.png",
    title: "Bharat Bhavan Visit",
    description: "Visited Bharat Bhavan, Bhopal's well-known arts centre, for an art exhibition, two years before I went on to redesign its entire brand identity, from logo to bags.",
    tag: "Art", software: "", link: "Completed" },
  { id: 5, x: 198, cluster: 1,
    logo: "/images/timeline/05-my-black-r15.png",
    title: "My Black R15",
    description: "The day I bought my black Yamaha R15, years before I went on to redesign a motorcycle instrument cluster for riders like me in my own Bike Dashboard project.",
    tag: "Personal", software: "", link: "Completed" },
  // 2022
  { id: 6, x: 263, cluster: 2,
    logo: "/images/timeline/06-sehore-village-survey.png",
    title: "Sehore Village Survey",
    description: "During my B.Arch, I surveyed 100 people in a remote village in Sehore, Madhya Pradesh: my first large field survey, done face to face with the community there.",
    tag: "Field Research", software: "", link: "Completed" },
  // 2023
  { id: 7, x: 328, cluster: 3,
    logo: "/images/timeline/07-figurine-dropshipping.png",
    title: "Figurine Dropshipping",
    description: "A short-run side business I started, sourcing anime figurines from Alibaba and selling them online through dropshipping, from product listings to customer orders.",
    tag: "E-commerce", software: "", link: "Completed" },
  { id: 8, x: 353, cluster: 3,
    logo: "/images/timeline/08-bharat-bhavan-rebrand.png",
    title: "Bharat Bhavan Rebrand",
    description: "A complete brand identity redesign for Bharat Bhavan, Bhopal's Charles Correa-designed arts centre: logo, posters, brochures, ID cards, packaging and bags.",
    tag: "Brand Identity", software: "", link: "Completed" },
  // 2024
  { id: 9, x: 418, cluster: 4,
    logo: "/images/timeline/09-auxost-cardyz.png",
    title: "Auxost: Cardyz",
    description: "Mobile interfaces for Cardyz, plus its NFC business cards and QR standees, letting retail customers tap or scan to see things like a menu, across business types.",
    tag: "Mobile UI", software: "", link: "Completed" },
  { id: 10, x: 443, cluster: 4,
    logo: "/images/timeline/10-auxost-bodyfuel.png",
    title: "Auxost: BodyFuel",
    description: "Product development, website design and inventory management for BodyFuel, Auxost's own fitness-supplement brand selling proteins, vitamins and more.",
    tag: "E-commerce", software: "", link: "Completed" },
  { id: 11, x: 468, cluster: 4,
    logo: "/images/timeline/11-auxost-agency-website.png",
    title: "Auxost: Agency Website",
    description: "Designed the website for Auxost, the marketing agency I interned with, presenting its services and its own product brands, BodyFuel and Cardyz, in one place.",
    tag: "Web Design", software: "", link: "Completed" },
  { id: 12, x: 493, cluster: 4,
    logo: "/images/timeline/12-lumen-horeca.png",
    title: "Lumen: HORECA",
    description: "Helped Lassi Corner set up a franchise and a new B2B income line, handling its packaging, marketing and Instagram. The B2B line grew 12% month on month.",
    tag: "Business Strategy", software: "", link: "Completed" },
  { id: 13, x: 518, cluster: 4,
    logo: "/images/timeline/13-lumen-sports-academy.png",
    title: "Lumen: Sports Academy",
    description: "Events, branding and advertising for a client running 3 to 4 sports academies across tennis, pickleball and swimming, all aimed at bringing in new members.",
    tag: "Marketing", software: "", link: "Completed" },
  { id: 14, x: 543, cluster: 4,
    logo: "/images/timeline/14-lumen-car-rental.png",
    title: "Lumen: Car Rental",
    description: "Growth work for a car-rental client: vehicle photo shoots, brochures, marketing and a full online presence, along with plans for expanding the business further.",
    tag: "Marketing", software: "", link: "Completed" },
  // 2025
  { id: 15, x: 608, cluster: 5,
    logo: "/images/timeline/15-lumen-strength-station.png",
    title: "Lumen: Strength Station",
    description: "Gym layout, branding, business plan and expansion strategy for Strength Station, bringing my architectural space planning into building a fitness brand.",
    tag: "Spatial Design", software: "", link: "Completed" },
  { id: 16, x: 633, cluster: 5,
    logo: "/images/timeline/16-lumen-bhopal-barbell-battle.png",
    title: "Lumen: Bhopal Barbell Battle",
    description: "A city strength event run end to end by Lumen: venues, vendors, gym-to-gym promotion, online marketing, sponsorships, a full prize pool and prize distribution.",
    tag: "Event Design", software: "", link: "Completed" },
  { id: 17, x: 658, cluster: 5,
    logo: "/images/timeline/17-lumen-oneworx.png",
    title: "Lumen: OneWorx",
    description: "Business models, brand identity and expansion plans for OneWorx, a co-working space, handled as a client of Lumen Consultancy, the design firm I co-founded.",
    tag: "Brand Strategy", software: "", link: "Completed" },
  { id: 18, x: 683, cluster: 5,
    logo: "/images/timeline/18-ceed-interviews.png",
    title: "CEED Interviews",
    description: "Interviewed for M.Des admission at IIT Bombay, IIT Delhi, IIT Kanpur, IIT Guwahati, IIT Roorkee and one more IIT, after the CEED design entrance exam.",
    tag: "Design Education", software: "", link: "Completed" },
  { id: 19, x: 708, cluster: 5,
    logo: "/images/timeline/19-bharat-nogyo.png",
    title: "Bharat Nōgyō",
    description: "A blockchain-enabled B2B platform linking Indian farmers to Japanese buyers, with 5 role-based dashboards. Finalist with Priyal, at the India Japan STI Forum, IISc Bangalore.",
    tag: "AgriTech", software: "Figma, Figma Make", link: "Completed" },
  { id: 20, x: 733, cluster: 5,
    logo: "/images/timeline/20-prestige-university.png",
    title: "Prestige University",
    description: "A university website and brand refresh built on Aaker's brand-personality model, as a team of three. Benchmarked against Princeton, Stanford and IIM Ahmedabad.",
    tag: "Brand Strategy", software: "Figma", link: "Completed" },
  { id: 21, x: 758, cluster: 5,
    logo: "/images/timeline/21-aarogya.png",
    title: "Aarogya+",
    description: "A health and wellness app with health scores, hydration insights and mental-health tools. Its features are backed by real Kaggle healthcare data analysed in Colab.",
    tag: "Health & Wellness", software: "Figma, Figma Make, Colab, Kaggle", link: "Completed" },
  { id: 22, x: 783, cluster: 5,
    title: "Tatix",
    description: "A speculative skin-worn tattoo that replaces phone taps with gesture, haptic and temperature cues. Grounded in MIT Media Lab research such as AlterEgo and DuoSkin.",
    tag: "Speculative Design", software: "", link: "Completed" },
  { id: 23, x: 808, cluster: 5,
    logo: "/images/timeline/23-samsung-bespoke-refrigerator.png",
    title: "Samsung Bespoke Refrigerator",
    description: "A redesign of the Samsung Bespoke Family Hub fridge touchscreen, judged on 7 criteria. Prototyped as a working smart-fridge OS with 20+ pages in Figma Make.",
    tag: "Smart Home", software: "Figma Make, Google Colab, Kaggle", link: "Completed" },
  { id: 24, x: 833, cluster: 5,
    logo: "/images/timeline/24-bike-dashboard-design.png",
    title: "Bike Dashboard Design",
    description: "A motorcycle instrument-cluster redesign built for readability in motion. Backed by a 194-rider survey and the AIS-071 and ISO 6727 standards, with a coded simulator.",
    tag: "Automotive", software: "Figma, Figma Make", link: "/projects/bike-dashboard-design" },
  { id: 25, x: 858, cluster: 5,
    logo: "/images/timeline/25-heuristic-evaluation.png",
    title: "Heuristic Evaluation",
    description: "A solo usability audit of a smart wearable, testing its interface screen by screen against Nielsen's 10 usability heuristics to find where it breaks down.",
    tag: "Usability", software: "", link: "Completed" },
  // 2026
  { id: 26, x: 923, cluster: 6,
    logo: "/images/timeline/26-myjio-customer-assistance.png",
    title: "MyJio Customer Assistance",
    description: "A chatbot concept for Jio's app, built on a Keyword Rulebook of customer phrases. Pairs every chat with a live emotion slider.",
    tag: "Conversational AI", software: "Figma", link: "/projects/myjio-customer-assistance" },
  { id: 27, x: 948, cluster: 6,
    logo: "/images/timeline/27-interactive-billboards.png",
    title: "Interactive Billboards",
    description: "A smart billboard system turning passive urban advertising into two-way public communication, built on surveys and field interviews in Ahmedabad and Gandhinagar.",
    tag: "Urban Design", software: "", link: "https://www.behance.net/gallery/249665017/Billboards-as-Interactive-Communication-Systems" },
  { id: 28, x: 973, cluster: 6,
    logo: "/images/timeline/28-intelligent-waste-disposal-system.png",
    title: "Intelligent Waste Disposal System",
    description: "A sensor-based smart bin that checks every disposal and replies with calm Hindi voice feedback. Built as a working prototype and installed in a real classroom.",
    tag: "Physical Computing", software: "Arduino IDE, GitHub, Claude Code, ElevenLabs", link: "/projects/intelligent-waste-disposal-system" },
  { id: 29, x: 998, cluster: 6,
    logo: "/images/timeline/29-un-sustainable-development-goals.png",
    title: "UN Sustainable Development Goals",
    description: "An interactive infographic series on progress across the UN Sustainable Development Goals, with a drill-down explorer showing where any country stands.",
    tag: "Data Visualization", software: "Figma, NotebookLM, Claude Code, GitHub, Vercel", link: "/projects/un-sdgs" },
  { id: 30, x: 1023, cluster: 6,
    logo: "/images/timeline/30-interactive-playkit-for-kids.png",
    title: "Interactive Playkit for Kids",
    description: "A play kit for children that joins tactile pieces with story-driven digital interaction, co-designed as a team of two and published on Behance as Play Trail.",
    tag: "Phygital Play", software: "Figma", link: "https://www.behance.net/gallery/255115915/Play-Trail-Interactive-Game-Design" },
  { id: 31, x: 1048, cluster: 6,
    logo: "/images/timeline/31-manch.png",
    title: "Manch",
    description: "A service design project connecting artists with the people who hire them, built entirely in Figma. Selected to present at the ServDesign Conference 2026.",
    tag: "Service Design", software: "Figma", link: "In Progress.." },
  { id: 32, x: 1073, cluster: 6, defaultSelected: true,
    logo: "/images/timeline/32-drive-wise.png",
    title: "Drive Wise",
    description: "A predictive vehicle-health platform that forecasts component wear before it fails, so owners only pay for repairs they need. Backed by a 72-owner survey.",
    tag: "Automotive", software: "Figma, FigJam, Google Forms, Sheets, Colab", link: "/projects/drive-wise" },
  { id: 33, x: 1098, cluster: 6,
    logo: "/images/timeline/33-storyloop.png",
    title: "StoryLoop",
    description: "A screen-free physiotherapy toy where children move a figurine through a resistance loop to unlock an audio story. Shaped by interviews with physiotherapists.",
    tag: "Health-Tech", software: "ESP32", link: "Completed" },
  { id: 34, x: 1123, cluster: 6,
    logo: "/images/timeline/34-placement-cell.png",
    title: "Placement Cell",
    description: "Designed the batch placement brochure and supported the placement cell: company outreach lists, recruiter follow-ups and one-to-one work with the cell head.",
    tag: "Brand Design", software: "", link: "In Progress.." },
  { id: 35, x: 1148, cluster: 6,
    logo: "/images/timeline/35-breathe-dial-nasal-strip.png",
    title: "Breathe-Dial Nasal Strip",
    description: "A reusable nasal strip that senses breathing overnight and lets the wearer dial in the right opening. Mapped as one ecosystem of sensors, Bluetooth, app and cloud.",
    tag: "Health-Tech", software: "", link: "Completed" },
  { id: 36, x: 1173, cluster: 6,
    logo: "/images/timeline/36-cadbury-ar-campaign.png",
    title: "Cadbury AR Campaign",
    description: "An augmented-reality marketing campaign for Cadbury, built as an interactive lens in Lens Studio, turning a brand advert into something people can play with.",
    tag: "AR", software: "Lens Studio", link: "Completed" },
  { id: 37, x: 1198, cluster: 6,
    logo: "/images/timeline/37-amazon-rainforest-vr.png",
    title: "Amazon Rainforest VR",
    description: "An immersive Amazon rainforest experience, with every model built in Blender and the world assembled in Unity. Published and playable on the Meta Quest 3.",
    tag: "VR", software: "Blender, Unity", link: "Completed" },
  { id: 38, x: 1223, cluster: 6,
    logo: "/images/timeline/38-immersive-art-exhibition.png",
    title: "Immersive Art Exhibition",
    description: "An immersive virtual art exhibition, with models and scenes built in Blender and then developed in Unity into a space visitors can walk through and explore.",
    tag: "XR", software: "Blender, Unity", link: "Completed" },
  { id: 39, x: 1248, cluster: 6,
    logo: "/images/timeline/39-canteen-queue-management.png",
    title: "Canteen Queue Management",
    description: "A study of our crowded campus canteen built on reviews from 204 people, shared as a research website. A low-tech queue app for staff and students is in progress.",
    tag: "Service Design", software: "", link: "https://zaletic.github.io/Canteen-Crowd-Analysis/" },
  { id: 40, x: 1273, cluster: 6,
    logo: "/images/timeline/40-bookmark-organiser.png",
    title: "Bookmark Organiser",
    description: "A Chrome extension to save, categorise and filter bookmarks and clear out dead or duplicate links. Built with Claude Code and published for anyone to install.",
    tag: "Productivity", software: "Claude Code", link: "Completed" },
  { id: 41, x: 1298, cluster: 6,
    logo: "/images/timeline/41-laws-of-ux-smartwatch-study.png",
    title: "Laws of UX: Smartwatch Study",
    description: "A side-by-side study of Google's and Apple's smartwatches, comparing how closely each interface follows the Laws of UX and where one outperforms the other.",
    tag: "Wearables", software: "", link: "Completed" },
  { id: 42, x: 1323, cluster: 6,
    logo: "/images/timeline/42-swiggy-customer-assistance.png",
    title: "Swiggy Customer Assistance",
    description: "A decision-support concept for Swiggy's customer-support agents, helping them reach the right decision faster whenever a customer query lands on their screen.",
    tag: "Customer Support", software: "", link: "In Progress.." },
  { id: 43, x: 1348, cluster: 6,
    logo: "/images/timeline/43-myalumnus.png",
    title: "MyAlumnus",
    description: "A gate-security app that manages visitor entry, designed end to end in a quick AI-enabled sprint, with the research, flows and interface all built using AI tools.",
    // Live (2026-10-22, Sukhman): its case study is published, so the link
    // opens it, the same as the other live projects.
    tag: "Security", software: "", link: "/projects/my-alumnus" },
  { id: 44, x: 1373, cluster: 6,
    logo: "/images/timeline/44-digital-cheque-system.png",
    title: "Digital Cheque System",
    description: "A proposed digital cheque system for India, mapped against every current RBI guideline, ahead of an implementation window expected only after 2028.",
    tag: "FinTech", software: "", link: "In Progress.." },
];
 
export const timelineClusters = [
  { year: "2020", x: 7 },
  { year: "2021", x: 122 },
  { year: "2022", x: 212 },
  { year: "2023", x: 277 },
  { year: "2024", x: 367 },
  { year: "2025", x: 557 },
  { year: "2026", x: 872 },
];
 
 
 
 
 
