// Single source for everything the site links to as "work": the homepage Selected Work list,
// the nav dropdowns, and the "Next case study" links at the foot of each case study.
//
// group:      "work" (case studies) | "recognition" (awards) | "side" (side projects)
// navLabel:   label in the nav dropdown (defaults to title)
// trackLabel: GA event_label for nav clicks; kept stable so historical menu_click data lines up
// gated:      the case study is behind PasswordGate
export const projects = [
  {
    group: "work",
    title: "NBPA Portal",
    navLabel: "NBPA Portal Mobile App",
    trackLabel: "NBPA Portal Case Study",
    href: "/nbpa-portal",
    gated: true,
    summary:
      "Self-service app for every NBA player, agent and advisor: licensing payouts, contracts and union news in one place.",
    role: "Director of Digital Product, NBPA",
    year: "2025",
    tags: ["Mobile", "iOS & Android", "Salesforce"],
    metric: "97% player & 98% agent adoption · $180M+ in annual licensing payouts",
  },
  {
    group: "work",
    title: "NBPA CRM",
    navLabel: "NBPA CRM (Salesforce)",
    trackLabel: "NBPA CRM Case Study",
    href: "/nbpa-crm",
    gated: true,
    summary:
      "Ground-up build of NBPA's Salesforce CRM, from concept to enterprise launch: personalized player journeys on one real-time, automated platform.",
    role: "Director of Digital Product, NBPA",
    year: "2025",
    tags: ["CRM", "Salesforce", "Operations"],
    metric: "The union's first end-to-end view of services delivered to every player",
  },
  {
    group: "work",
    title: "Poeltl",
    navLabel: "Poeltl: NBA Guessing Game",
    trackLabel: "Poeltl Case Study",
    href: "/poeltl",
    gated: true,
    summary: "Full product relaunch of the NBPA-acquired, Wordle-style daily NBA guessing game.",
    role: "Director of Digital Product, NBPA",
    year: "2024–25",
    tags: ["Web", "Game", "Growth"],
    metric: "~800K peak monthly users · 9.4M+ lifetime users · 21M+ page views",
  },
  {
    group: "work",
    title: "REVE Model 1",
    navLabel: "REVE Model 1 iOS App",
    trackLabel: "REVE Model 1 Case Study",
    href: "/reve-model-1",
    gated: false,
    summary:
      "Analog-style synth and echo machine, ported solo from the browser to a native iOS DSP engine with AI coding agents.",
    role: "Founder, design & engineering",
    year: "2026",
    tags: ["iOS", "AUv3", "Audio", "AI-native"],
    metric: "~27.5 hours from first commit to shippable build",
  },
  {
    group: "recognition",
    title: "NBPA refurbishment of Rucker Park, Harlem",
    trackLabel: "Rucker Park",
    href: "https://www.hashtagsports.com/awards/shortlist-2022/nbpa-refurbishment-of-rucker-park-harlem",
    external: true,
    summary: "Hashtag Sports Awards shortlist",
    year: "2022",
  },
  {
    group: "recognition",
    title: "NBPA 450 Gives: It's Better to Click & Receive",
    trackLabel: "450 Gives",
    href: "https://www.hashtagsports.com/awards/shortlist-2022/nbpa-450-gives-its-better-to-click-receive",
    external: true,
    summary: "Hashtag Sports Awards shortlist",
    year: "2022",
  },
  {
    group: "side",
    title: "Breakbeat Generator",
    trackLabel: "Breakbeat Generator",
    href: "https://breaks.davebokil.com/",
    external: true,
    summary: "Web-based breakbeat generator",
  },
  {
    group: "side",
    title: "FripperTripper Web Synth",
    trackLabel: "Web Based Synthesizer",
    href: "https://frippertripper.davebokil.com/",
    external: true,
    summary: "Web-based synthesizer",
  },
]

export const projectsIn = (group) => projects.filter((p) => p.group === group)

// The case study after `href`, wrapping around (internal case studies only)
export function nextCaseStudy(href) {
  const studies = projectsIn("work").filter((p) => !p.external)
  const i = studies.findIndex((p) => p.href === href)
  return studies[(i + 1) % studies.length]
}
