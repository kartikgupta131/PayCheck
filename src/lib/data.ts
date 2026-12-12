// ============================================================
// All copy, numbers and sources in one place.
// Rule: every real-world number has a source. Every demo number
// is labelled "illustrative". Proposed features are labelled.
// ============================================================

// "/#x" = section on the home page, "/x" = its own page
export const NAV = [
  { label: "Who it's for", href: "/#who" },
  { label: "Try PayCheck", href: "/#paycheck" },
  { label: "Why now", href: "/#why-now" },
  { label: "Get started", href: "/#buy" },
  { label: "Business case", href: "/business-case" },
  { label: "Proof", href: "/proof" },
] as const;

// ---------- Verified industry numbers (checked 12 Dec 2026) ----------
export const STATS = [
  {
    value: 725, prefix: "$", suffix: "M",
    label: "Cargo theft losses, US & Canada, 2025",
    delta: "↑ 60% vs 2024",
    source: "FBI IC3 advisory, 30 Apr 2026",
    href: "https://www.ic3.gov/PSA/2026/PSA260430",
  },
  {
    value: 273990, prefix: "$", suffix: "",
    label: "Average value of one theft, 2025",
    delta: "↑ 36%",
    source: "FBI IC3 advisory, 30 Apr 2026",
    href: "https://www.ic3.gov/PSA/2026/PSA260430",
  },
  {
    value: 304.6, prefix: "$", suffix: "M", decimals: 1,
    label: "Estimated losses in Q2 2026 alone",
    delta: "vs $135.7M in Q2 2025",
    source: "Verisk CargoNet, Q2 2026",
    href: "https://www.verisk.com/company/newsroom/cargo-theft-losses-more-than-double-to-$304-million-in-q2-despite-a-drop-in-thefts-driven-by-high-value-metals-and-technology-heists/",
  },
] as const;

export const STATS_CAVEAT =
  "These are total cargo-theft figures, most of it email and account compromise. They show the size of the pain, not losses caused by voice cloning, and not NeuroCall's market.";

export const VOICE_SIGNAL = {
  text: "Organised cargo networks are increasingly using AI-generated voices and synthetic identities to get past verification calls.",
  source: "FreightWaves, industry reporting, 2026",
  href: "https://www.freightwaves.com/?p=566981",
};

// ---------- Neural Defend facts, from the official problem brief ----------
export const PROOF = [
  { big: "#1 & #2", small: "of 28 audio-deepfake detectors in the Podonos benchmark (99.93%)" },
  { big: "3 / 4,524", small: "clips misjudged in that benchmark" },
  { big: "< 24 hrs", small: "to go live, with two lines to integrate, per Neural Defend" },
];

// ---------- Problem cards ----------
export const PROBLEMS = [
  {
    key: "clone", kicker: "01 · Voice cloning", title: "A trusted voice, copied.",
    text: "A criminal uses a few seconds of public audio to imitate a dispatcher the driver talks to every day.",
  },
  {
    key: "route", kicker: "02 · False instructions", title: "The address changes mid-route.",
    text: "The driver gets a call: “Change of plan, deliver to the new yard.” It sounds right, so the truck turns.",
  },
  {
    key: "cargo", kicker: "03 · Cargo diversion", title: "The load is released to the wrong hands.",
    text: "A fake release authorisation moves a container before anyone checks who actually asked for it.",
  },
] as const;

// ---------- Simulation ----------
export const SIM_STAGES = [
  "Incoming communication",
  "Voice signal analysis",
  "Synthetic speech risk assessment",
  "Caller identity verification",
  "Authorisation decision",
] as const;

export const SIM_SCENARIOS = {
  genuine: {
    caller: "Dispatch Operations · Pune hub",
    request: "Confirm delivery window for load NC-48213 (sample)",
    risk: 7,
  },
  clone: {
    caller: "Dispatch Operations · Pune hub",
    request: "Change delivery address for load NC-48213 (sample) to a new yard",
    risk: 94,
  },
} as const;

// ---------- How it works ----------
export const STEPS = [
  { n: "01", title: "Connect", text: "NeuroCall receives a copy of the call audio through a supported integration. The caller notices nothing." },
  { n: "02", title: "Analyze", text: "The voice is checked for synthetic-speech signals while the call is still going on." },
  { n: "03", title: "Verify", text: "Proposed for logistics: match the caller against the people authorised to give instructions." },
  { n: "04", title: "Protect", text: "The agent sees a signal and asks for more proof before a sensitive change. NeuroCall never blocks anyone on its own." },
] as const;

// ---------- Industries ----------
export const INDUSTRIES = [
  {
    key: "brokerage", title: "Freight Brokerage", priority: "First focus",
    text: "Brokers match loads with carriers they have often never met, mostly over the phone.",
    scenario: "A fake carrier calls a broker to book a high-value load.",
    fit: "Flag a synthetic voice during carrier calls, before the load is tendered.",
    hue: "#00E5FF",
  },
  {
    key: "forwarding", title: "Freight Forwarding", priority: "First focus",
    text: "Forwarders coordinate shippers, carriers, customs and warehouses across borders.",
    scenario: "A caller impersonates a client to change a consignee.",
    fit: "Hold consignee and release changes when a voice looks synthetic.",
    hue: "#2563EB",
  },
  {
    key: "trucking", title: "Trucking & Fleet Operations", priority: "Next",
    text: "Drivers act on spoken instructions from dispatch, often on the road.",
    scenario: "A fake dispatcher calls a driver with a new delivery address.",
    fit: "Proposed: a check on dispatch calls before route changes are accepted.",
    hue: "#00E5A8",
  },
  {
    key: "digital", title: "Digital Freight Platforms", priority: "First focus",
    text: "Platforms onboard thousands of carriers and shippers at high speed.",
    scenario: "Account takeover followed by a phone call to support.",
    fit: "Screen support calls that try to change bank details or contacts.",
    hue: "#8B5CF6",
  },
  {
    key: "maritime", title: "Shipping & Maritime", priority: "Later",
    text: "Release of containers at ports depends on trusted authorisations.",
    scenario: "A cloned executive voice approves an urgent container release.",
    fit: "Flag suspicious executive instructions on release calls.",
    hue: "#38BDF8",
  },
  {
    key: "courier", title: "Courier & Express Logistics", priority: "Later",
    text: "Call centres handle redirect and hold requests at very high volume.",
    scenario: "A caller redirects a high-value parcel to a new address.",
    fit: "Check the voice on redirect calls for high-value parcels.",
    hue: "#FFB020",
  },
] as const;

// ---------- Hubs and routes for the globe and the map ----------
export const HUBS = [
  { id: "mum", name: "Mumbai · JNPT", lat: 18.95, lon: 72.95 },
  { id: "del", name: "Delhi NCR", lat: 28.6, lon: 77.2 },
  { id: "che", name: "Chennai", lat: 13.08, lon: 80.27 },
  { id: "sin", name: "Singapore", lat: 1.29, lon: 103.85 },
  { id: "sha", name: "Shanghai", lat: 31.23, lon: 121.47 },
  { id: "dxb", name: "Jebel Ali · Dubai", lat: 25.0, lon: 55.06 },
  { id: "rtm", name: "Rotterdam", lat: 51.92, lon: 4.48 },
  { id: "ham", name: "Hamburg", lat: 53.55, lon: 9.99 },
  { id: "lax", name: "Los Angeles · Long Beach", lat: 33.75, lon: -118.2 },
  { id: "chi", name: "Chicago", lat: 41.88, lon: -87.63 },
  { id: "lrd", name: "Laredo", lat: 27.5, lon: -99.5 },
  { id: "nyc", name: "New York · New Jersey", lat: 40.67, lon: -74.04 },
  { id: "san", name: "Santos", lat: -23.96, lon: -46.33 },
  { id: "dur", name: "Durban", lat: -29.86, lon: 31.03 },
  { id: "syd", name: "Sydney", lat: -33.87, lon: 151.2 },
  { id: "tyo", name: "Tokyo", lat: 35.6, lon: 139.8 },
] as const;

export type HubId = (typeof HUBS)[number]["id"];

export const ROUTES: [HubId, HubId][] = [
  ["mum", "dxb"], ["mum", "sin"], ["del", "mum"], ["che", "sin"], ["sin", "sha"],
  ["sha", "lax"], ["tyo", "lax"], ["dxb", "rtm"], ["rtm", "nyc"], ["ham", "nyc"],
  ["lax", "chi"], ["lrd", "chi"], ["chi", "nyc"], ["nyc", "san"], ["dur", "sin"],
  ["syd", "sin"], ["sha", "tyo"], ["dur", "rtm"], ["mum", "dur"], ["sin", "rtm"],
];

// ---------- Network monitor (ILLUSTRATIVE ONLY) ----------
export const MONITOR = [
  { label: "Connected logistics hubs", base: 16, drift: 0 },
  { label: "Communications monitored", base: 18240, drift: 7 },
  { label: "Identity checks", base: 4312, drift: 3 },
  { label: "Potential threats flagged", base: 23, drift: 0.02 },
] as const;

// ---------- Why ----------
export const FEATURES = [
  {
    key: "detect", title: "AI Voice Threat Detection", status: "live" as const,
    text: "Neural Defend's detector ranked #1 of 28 in the Podonos audio benchmark. NeuroCall brings it to live calls.",
  },
  {
    key: "speaker", title: "Authorized Speaker Verification", status: "proposed" as const,
    text: "Check that the caller is on the list of people allowed to change a shipment.",
  },
  {
    key: "risk", title: "Suspicious Caller Risk Analysis", status: "proposed" as const,
    text: "Combine the voice signal with spoofed numbers and unusual requests into one risk score.",
  },
  {
    key: "workflow", title: "Secure Shipment Authorization", status: "proposed" as const,
    text: "High-risk changes pause until a callback on a trusted number confirms them, inside the TMS.",
  },
];


export const LINKS = {
  neuralDefend: "https://neuraldefend.com/platform/neurocall",
  podonos: "https://www.podonos.com/blog/audio-deepfake-detection-benchmark-neural-defend-leads",
};

// ---------- Podonos audio-deepfake benchmark (4,524 English clips) ----------
// Source: podonos.com blog. acc = accuracy %, fpr = real voices wrongly flagged %, fnr = fakes missed %.
export const BENCH = [
  { name: "Neural Defend", acc: 99.93, fpr: 0.1, fnr: 0.0, us: true },
  { name: "deetech.ai", acc: 99.56, fpr: 0.4, fnr: 0.4 },
  { name: "Resemble AI", acc: 99.47, fpr: 0.7, fnr: 0.4 },
  { name: "Hiya*", acc: 99.14, fpr: 0.5, fnr: 1.2 },
  { name: "Pindrop", acc: 95.05, fpr: 6.2, fnr: 3.7 },
  { name: "Hive", acc: 83.53, fpr: 2.4, fnr: 30.5 },
  { name: "Reality Defender*", acc: 71.27, fpr: 53.7, fnr: 3.6 },
] as const;

export const BENCH_FACTS = [
  { big: "3", small: "mistakes in 4,524 clips, for each of Neural Defend's two models" },
  { big: "89–118 ms", small: "latency per check (self-reported by Neural Defend)" },
  { big: "28", small: "systems tested: 18 commercial, the rest open-source" },
];

// From neuraldefend.com/platform/neurocall
export const DEPLOY = ["Managed cloud", "Private cloud / VPC", "Secure container", "On-premises", "Air-gapped"];
export const SDKS = ["REST API", "Python", "TypeScript / Node.js", "Go", "Java", "Android", "iOS", "Flutter"];
