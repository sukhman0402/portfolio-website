// Bike Dashboard HIGHLIGHTS (5 steps): the sections on
// /projects/bike-dashboard-design (what "View Project" opens). The
// 13-chapter Deep Dive is on /projects/bike-dashboard-design/full.
//
// FORMAT: the same Highlights rules as every project
// (claude/case-study-short-format-rules.md, Placement Drive project), rendered
// by src > components > ShortStep.js. One new generic kind, `figure` (one
// image across the 3 columns). Accent Ducati-style red #CC0000 (D13).
// Survey figures recomputed from the response sheet (n = 194). Standards are
// marked verified or design target. Not tested with riders, said plainly.
// No em dashes, no colons in any copy here.

const ACCENT = "#CC0000";
const IMG = "/images/projects/bike-dashboard-design/short";
const RESEARCH_SITE = "https://bike-dashboard-research.vercel.app";
const SIMULATOR = "https://bike-dashboard-sim.vercel.app";
const img = (file, width, height, alt) => ({ src: `${IMG}/${file}`, width, height, alt });

export const bikeDashboardShortCaseStudy = {
  sections: [
    // ------------------------------------------------- 1 RESEARCH
    {
      id: "research",
      tocLabel: "Research",
      short: true,
      accent: ACCENT,
      heading: "Research",
      intro: [
        "The work started from three sources. What riders say they read, what real dashboards on the road show, and what the standards already fix for every production bike.",
      ],
      open: { text: "Riders read two things before anything else,", accent: "speed and fuel." },
      parts: [
        {
          heading: "Survey",
          text: [
            "A 20-question survey reached 194 two-wheeler riders. It asked what they check while riding, what must never leave the screen and when the dashboard becomes hard to read.",
          ],
          visual: {
            kind: "numbers",
            items: [
              { value: "194", cap: "riders answered, most of them daily commuters" },
              { value: "88.7", small: "%", cap: "want speed always visible", accent: true },
              { value: "85.6", small: "%", cap: "want fuel or battery always visible" },
            ],
          },
        },
        {
          heading: "Five dashboards in the field",
          text: [
            "Five parked two-wheelers were photographed, one from each category, from a sports bike to an electric scooter. The digital and analog clusters were compared on what they put in the centre and how much else they carry.",
          ],
          visual: {
            kind: "screens",
            wide: true,
            screens: [
              { ...img("field-1.jpg", 355, 266, "Yamaha R15 V3 LCD cluster, photographed parked"), tag: "Sports bike", title: "Yamaha R15 V3", text: "Gear and speed as large LCD segments." },
              { ...img("field-2.jpg", 355, 266, "Hero Honda Splendor twin analog dials"), tag: "Commuter", title: "Hero Honda Splendor", text: "Two dials, speed and fuel only." },
              { ...img("field-3.jpg", 355, 266, "Bajaj Avenger single round dial"), tag: "Cruiser", title: "Bajaj Avenger", text: "One round dial with a small digital strip." },
              { ...img("field-4.jpg", 355, 266, "Suzuki Access scooter dial"), tag: "Scooter", title: "Suzuki Access", text: "A wide dial, the most common type in the survey." },
              { ...img("field-5.jpg", 355, 266, "TVS iQube electric scooter display"), tag: "Electric scooter", title: "TVS iQube", text: "A dark glass screen that reflects the sky." },
            ],
          },
        },
        {
          heading: "The stock Panigale V4 screen",
          text: [
            "The stock 6.9 inch screen of the Panigale V4 was marked up for what it asks the eye to do. It is built for the track, and the lap timer is its biggest number.",
          ],
          visual: {
            kind: "figure",
            img: img("stock-annotated.jpg", 2060, 1090, "Stock Ducati Panigale V4 TFT screen with five numbered problem markers"),
            keys: [
              { no: "01", title: "Lap timer is the biggest number", text: "Useful on a track day, noise on a commute.", accent: true },
              { no: "02", title: "Gear sits inside a ring", text: "It competes with the timer for attention." },
              { no: "03", title: "Five rider aid levels", text: "DTC, DSC, DWC, EBC and ABS take a full column." },
              { no: "04", title: "Rev scale on the top edge", text: "Long, in small numerals." },
              { no: "05", title: "Small tell-tales", text: "Along the bottom, next to text." },
            ],
            note: "Cockpit photography by Ducati Motor Holding, used for an academic concept.",
          },
        },
        {
          heading: "Standards",
          text: [
            "Tell-tale colours and symbols are fixed by standards, so they were read before any icon was drawn. Where a number could not be checked against the source, it stays a design target.",
          ],
          visual: {
            kind: "lines",
            rows: [
              { label: "AIS-071 Part 1", lines: [{ t: "Tell-tale colour meaning, clause 4.4.5. Red danger, amber caution, green active, blue high beam. Verified.", accent: true }] },
              { label: "ISO 6727", lines: [{ t: "Tell-tale symbol shapes. Symbol numbers still to check against the standard." }] },
              { label: "Design targets", lines: [{ t: "Digits at least 4.0 mm, contrast at least 4.5 to 1, transitions under 300 ms. Set as targets, never measured." }] },
            ],
          },
        },
      ],
      close: { text: "The standards decide the colours,", accent: "the riders decide what sits in the centre." },
    },

    // ------------------------------------------------- 2 INSIGHTS AND DEFINE
    {
      id: "insights",
      tocLabel: "Insights",
      short: true,
      accent: ACCENT,
      heading: "Insights and Define",
      intro: [
        "Most riders find their dashboard easy to read on an ordinary day. The trouble arrives with the conditions, so the design was defined around the worst light, not the showroom.",
      ],
      open: { text: "The dashboard is rarely the problem,", accent: "the light is." },
      parts: [
        {
          heading: "Reading conditions",
          text: [
            "96.9% of riders called their current dashboard easy to read. Asked when it gets hard, more than half named bright sunlight and rain.",
          ],
          visual: {
            kind: "numbers",
            items: [
              { value: "55.2", small: "%", cap: "struggle in bright sunlight", accent: true },
              { value: "50.5", small: "%", cap: "struggle in rain" },
              { value: "38.7", small: "%", cap: "struggle with glare and reflection" },
            ],
          },
        },
        {
          heading: "The moment to prevent",
          text: [
            "A fictional rider, Sahaj, rides a Panigale V4 on the road and on track days. A six-panel storyboard follows one session, and the design was aimed at three of its moments.",
          ],
          visual: {
            kind: "screens",
            wide: true,
            screens: [
              { ...img("story-3.jpg", 592, 212, "Storyboard sketch, sunlight hits the TFT screen"), tag: "Panel 03", title: "Sun hits the screen", text: "The display goes flat in direct light.", accent: true },
              { ...img("story-4.jpg", 592, 212, "Storyboard sketch, rider approaching a corner"), tag: "Panel 04", title: "Gear unreadable", text: "A corner is coming and the gear cannot be found." },
              { ...img("story-6.jpg", 592, 212, "Storyboard sketch, rider back in the pits"), tag: "Panel 06", title: "Back in the pits", text: "The rider blames the screen, not the ride." },
            ],
            note: "Sahaj is a fictional persona, built to frame the research.",
          },
        },
        {
          heading: "What a glance must carry",
          text: [
            "The findings were turned into three rules that every concept was judged against.",
          ],
          visual: {
            kind: "flow",
            align: true,
            steps: [
              { tag: "Rule 01", title: "Speed owns the centre", items: ["Largest element, dead centre", "Speed 88.7% and fuel 85.6% move together"], accent: true },
              { tag: "Rule 02", title: "Built for the worst light", items: ["White on true black", "A separate Rainy colour scheme"] },
              { tag: "Rule 03", title: "Colour means status", items: ["Red only for danger", "Brand red stays in the accent layer"] },
            ],
          },
        },
      ],
      close: { text: "Every concept had to answer one question,", accent: "what sits in the centre." },
    },

    // ------------------------------------------------- 3 IDEATION
    {
      id: "ideation",
      tocLabel: "Ideation",
      short: true,
      accent: ACCENT,
      heading: "Ideation",
      intro: [
        "Four layouts were sketched by hand and all four were taken to high fidelity inside the real cockpit. Each tested a different answer to the same question.",
      ],
      open: { text: "Four directions, one canvas,", accent: "6.9 inches wide." },
      parts: [
        {
          heading: "The canvas",
          text: [
            "Every layout had to fit the stock screen, a 6.9 inch TFT at 1280 by 480 pixels, worked with handlebar switches and never touched.",
          ],
          visual: {
            kind: "figure",
            img: img("envelope.jpg", 1360, 670, "Panigale V4 cockpit with coloured guide lines marking the screen's edges and centre"),
            keys: [
              { no: "Screen", title: "6.9 in, 1280 × 480 px", text: "An 8 to 3 aspect ratio, optically bonded against reflection.", accent: true },
              { no: "Input", title: "Non-touch", text: "Handlebar switchgear only, gloves on." },
              { no: "Environment", title: "About 1000 nits, IP67", text: "From −10 °C to +55 °C, as documented for the stock unit." },
            ],
          },
        },
        {
          heading: "Four concepts",
          text: [
            "Each sketch became a high-fidelity screen. They differ in what sits in the centre and what moves to the edges.",
          ],
          visual: {
            kind: "screens",
            wide: true,
            screens: [
              { ...img("concept-1.jpg", 640, 240, "Concept 01, Rainy, blue twin-arc layout"), tag: "01", title: "Rainy", text: "Blue scheme for wet riding, speed in twin arcs." },
              { ...img("concept-2.jpg", 640, 240, "Concept 02, rider aids, timer-first layout"), tag: "02", title: "Rider aids", text: "Keeps the stock hierarchy, reworks the aid column." },
              { ...img("concept-3.jpg", 640, 240, "Concept 03, Road, speed-centred layout"), tag: "03", title: "Road", text: "Speed centred, gear beside it, fuel below.", accent: true },
              { ...img("concept-4.jpg", 640, 240, "Concept 04, compact central capsule"), tag: "04", title: "Compact", text: "Gear, speed and rpm packed into one capsule." },
            ],
          },
        },
        {
          heading: "Why Road",
          text: [
            "The four were compared on the three rules. Road was the only one that kept speed and fuel on one vertical line with the fewest elements competing for the eye.",
          ],
          visual: {
            kind: "compare",
            labelCol: true,
            columns: [
              { name: "Centre", sub: "what the eye lands on" },
              { name: "Edges", sub: "what moves aside" },
              { name: "Verdict", sub: "against the three rules" },
            ],
            rows: [
              { label: "01 Rainy", cells: ["Speed in busy twin arcs", "Service reminder, tell-tales", "Frame competes with speed"] },
              { label: "02 Rider aids", cells: ["Lap timer and gear ring", "Five aid levels", "Timer still wins the centre"] },
              { label: "03 Road", cells: ["Speed, gear beside it", "Fuel below, tell-tales on the edges", "Chosen"], accent: true },
              { label: "04 Compact", cells: ["Speed in a capsule", "Gear and rpm shrink to boxes", "Gear shrinks beside speed"] },
            ],
          },
        },
      ],
      close: { text: "Road won because it puts", accent: "the fewest things in front of the rider." },
    },

    // ------------------------------------------------- 4 DESIGN
    {
      id: "design",
      tocLabel: "Design",
      short: true,
      accent: ACCENT,
      heading: "Design",
      intro: [
        "The Road screen keeps speed and gear in the middle band and moves everything else to the edges. Warnings follow the standard colours and keep their symbol.",
      ],
      open: { text: "Speed and gear,", accent: "found in one glance." },
      parts: [
        {
          heading: "The Road screen",
          text: [
            "Speed is the largest element and sits dead centre, with gear at the same height to its right. Fuel is a row of eight segments directly under speed.",
          ],
          visual: {
            kind: "figure",
            img: img("road-cluster.jpg", 2060, 1018, "Final Road screen with seven numbered callouts"),
            keys: [
              { no: "01", title: "Speed, largest and centred", text: "Heavy numerals, white on black.", accent: true },
              { no: "02", title: "Gear, same height as speed", text: "No ring and no competing timer." },
              { no: "03", title: "Active warning", text: "The standard symbol plus a short line of text." },
              { no: "04", title: "Fuel, eight segments", text: "Directly under speed." },
              { no: "05", title: "Rev arc", text: "Wraps speed, the only large use of brand red." },
              { no: "06", title: "Tell-tales on the edges", text: "In the standard colours." },
              { no: "07", title: "Switchgear arrows", text: "At both edges, for the non-touch controls." },
            ],
          },
        },
        {
          heading: "One warning language",
          text: [
            "An active warning shows its standard symbol and a plain line such as Rear ABS Inactive. Text supports the symbol and never replaces it.",
          ],
          visual: {
            kind: "lines",
            rows: [
              { label: "Red", lines: [{ t: "Danger, for oil pressure, coolant and charging faults", accent: true }] },
              { label: "Amber", lines: [{ t: "Caution, for ABS, engine and service warnings" }] },
              { label: "Green", lines: [{ t: "Active, for indicators and auto headlamp" }] },
              { label: "Blue", lines: [{ t: "High beam" }] },
              { label: "White", lines: [{ t: "Information, for fuel, time and air temperature" }] },
            ],
            note: "20 tell-tales are mapped with their colour, behaviour and trigger in the Full Case-study.",
          },
        },
        {
          heading: "Before and after",
          text: [
            "The same cockpit, the stock race screen against the Road screen.",
          ],
          visual: {
            kind: "screens",
            wide: true,
            screens: [
              { ...img("before.jpg", 1100, 660, "Stock Panigale V4 race screen in the cockpit"), tag: "Before", title: "Stock screen", text: "Lap timer first, gear in a ring, five aid levels." },
              { ...img("after.jpg", 1100, 660, "Road screen in the Panigale V4 cockpit"), tag: "After", title: "Road screen", text: "Speed and gear first, one warning line.", accent: true },
            ],
          },
        },
      ],
      close: { text: "Brand red is kept for the rev arc,", accent: "so red on a warning still means danger." },
    },

    // ------------------------------------------------- 5 OUTCOME
    {
      id: "outcome",
      tocLabel: "Outcome",
      short: true,
      accent: ACCENT,
      heading: "Outcome",
      intro: [
        "The Road screen now runs as a coded simulator in the browser, next to four high-fidelity screens, a symbol sheet and a Figma Make prototype. None of it has been tested with riders yet, and the first test is set out below.",
      ],
      open: { text: "A cluster is only as good as its glance,", accent: "and that still needs testing." },
      parts: [
        {
          heading: "The simulator",
          text: [
            "The keyboard stands in for the handlebar. Ignition, throttle, brake and gears drive speed, revs and fuel, and five scripted faults show how a warning takes the left panel.",
            "Every speed, rev, fuel level, temperature and warning in it is scripted, not real vehicle data.",
          ],
          visual: {
            kind: "walkthrough",
            wide: true,
            image: img("sim-live.jpg", 1222, 460, "The simulator mid-ride at 167 km/h in third gear, with an ABS fault warning"),
            screens: [
              { name: "Ride", text: "Ignition, start, throttle, brake, clutch and gears." },
              { name: "Handlebar", text: "Indicators, hazard, high beam and riding mode." },
              { name: "Faults", text: "Ice, oil pressure, ABS, low fuel and service, on demand." },
            ],
            links: [{ label: "Try the simulator", href: SIMULATOR }],
          },
        },
        {
          heading: "Where it stands",
          visual: {
            kind: "status",
            lists: [
              { label: "Done", items: ["Coded simulator of the Road screen", "Four high-fidelity screens", "Symbol sheet of 20 tell-tales", "Figma Make prototype, Rainy screen interactive"], accent: 0 },
              { label: "Not yet", muted: true, items: ["Any test with riders", "Digit size, contrast and brightness on a real panel"] },
            ],
          },
        },
        {
          heading: "The first test",
          text: [
            "A glance test in daylight, planned and not yet run.",
          ],
          visual: {
            kind: "flow",
            align: true,
            steps: [
              { tag: "Step 01", title: "Show it briefly", items: ["The simulator for a fraction of a second", "Outdoors, in bright light"] },
              { tag: "Step 02", title: "Ask three things", items: ["Speed", "Gear", "Any warning"] },
              { tag: "Step 03", title: "Compare", items: ["Against the stock screen", "Same riders, same light"], accent: true },
            ],
          },
        },
        {
          heading: "What is next",
          visual: {
            kind: "status",
            lists: [
              { label: "Next", items: ["Run the glance test", "Fuel segments in white, red only on reserve", "The Rainy scheme in the simulator"] },
              { label: "Later", muted: true, items: ["Auto brightness from ambient light", "Check ISO 6727 symbol numbers", "Scooter and commuter versions"] },
            ],
            note: "An academic concept, not affiliated with or endorsed by Ducati.",
          },
        },
      ],
      close: { text: "Designed for one glance,", accent: "to be proven in one glance." },
    },
  ],
  endLinks: [
    { label: "View Full Case-study", href: "/projects/bike-dashboard-design/full" },
    { label: "View Prototype", href: SIMULATOR, external: true },
    { label: "View Research Website", href: RESEARCH_SITE, external: true },
  ],
};

export { RESEARCH_SITE, SIMULATOR };
