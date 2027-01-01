import type { StaticImageData } from "next/image";
import * as img from "@/lib/images";

export type Group = "products" | "websites" | "personal";

export type Project = {
  slug: string;
  name: string;
  tag: string;
  kind: string;
  group: Group;
  summary: string;
  lead: string;
  ground: string;
  text: string;
  cover: { src: StaticImageData; alt: string };
  logo: { src: StaticImageData; ground: string };
  facts: [label: string, value: string][];
  url?: string;
  work: { src: StaticImageData; alt: string; title: string; text: string }[];
  result?: { title: string; text: string };
};

/** In the order they appear in menus and lists. "Next project" follows it too. */
export const projects: Project[] = [
  {
    slug: "testlify",
    name: "Testlify",
    tag: "for hiring teams.",
    kind: "Hiring platform",
    group: "products",
    summary: "Everything about a candidate, on one page.",
    lead: "One applicant leaves behind test scores, a personality profile, video answers and proctoring checks. The person hiring needs one thing from all of it: should we interview them?",
    ground: "#8f1a24",
    text: "#fff4ee",
    cover: { src: img.testlify, alt: "Candidate report with scores and trust checks" },
    logo: { src: img.logoTestlify, ground: "#fbf9f5" },
    facts: [
      ["Role", "Led product design, from MVP through product-market fit"],
      ["With", "HNR Tech, Nov 2022 to Nov 2023"],
    ],
    url: "https://testlify.com/",
    work: [
      {
        src: img.dTestlify4,
        alt: "Scores for three tests with the skills inside each one",
        title: "The score, then what’s behind it",
        text: "Every test opens into the skills it measured, so a 75% stops being a mystery.",
      },
      {
        src: img.dTestlify3,
        alt: "Trust score with proctoring checks and a webcam capture",
        title: "Can you trust the result?",
        text: "Proctoring data becomes a short list of plain questions, next to the webcam captures.",
      },
      {
        src: img.dTestlify2,
        alt: "Test library with filters and test cards",
        title: "Choosing a test without opening ten",
        text: "Level, number of questions and length sit in the same spot on every card in a library of 250 templates.",
      },
    ],
    result: {
      title: "Testlify grew to $1M in annual recurring revenue.",
      text: "I owned the product UX, the onboarding and the feature releases along the way. The onboarding reveals features step by step, which lifted trial-to-paid conversion and new-user activation.",
    },
  },
  {
    slug: "phlox",
    name: "Phlox admin",
    tag: "for a busy office.",
    kind: "Back office",
    group: "products",
    summary: "Every game, and who’s photographing it.",
    lead: "Phlox photographs school sports around Houston. Behind the website, the office has to get a photographer to every event, keep up with orders and pay people. This is where they do it.",
    ground: "#3d0a34",
    text: "#fbeef6",
    cover: { src: img.phlox, alt: "Events table in the admin portal" },
    logo: { src: img.logoPhlox, ground: "#ffffff" },
    facts: [
      ["Role", "Requirements, UX and design"],
      ["With", "HNR Tech"],
    ],
    work: [
      {
        src: img.dPhlox2,
        alt: "Events table in the Phlox admin portal",
        title: "One table for the whole season",
        text: "Filters, bulk actions and dates sit above the list, so the office can find a game quickly and update many at once.",
      },
      {
        src: img.dPhlox3,
        alt: "Event rows in red and yellow with a legend",
        title: "Colour means a problem",
        text: "Red rows have no photographer and yellow rows clash in time. Everything else stays white.",
      },
    ],
    result: {
      title: "The components I documented sped up later features.",
      text: "They also cut support work. It started as stakeholder goals, which I turned into UX specifications and then into the finished portal.",
    },
  },
  {
    slug: "flow",
    name: "Flow Simplicity",
    tag: "for maintenance crews.",
    kind: "Maintenance app",
    group: "products",
    summary: "Every job, every technician, one board.",
    lead: "A maintenance team has jobs in different places, at different stages, with different people. The app shows the same jobs three ways, and each view answers a different question.",
    ground: "#33319a",
    text: "#f3f3ff",
    cover: { src: img.flow, alt: "Job board" },
    logo: { src: img.logoFlow, ground: "#ffffff" },
    facts: [
      ["Role", "Product design"],
      ["Covers", "Interventions, technicians, customers, inventory and statistics"],
    ],
    work: [
      {
        src: img.dFlow1,
        alt: "Board with planned, in progress, pending and completed jobs",
        title: "What’s next?",
        text: "Each card has the customer, place, time and technician, so nobody has to open it to know what to do.",
      },
      {
        src: img.dFlow2,
        alt: "Map with the location of a job",
        title: "Where is it?",
        text: "The map puts the same jobs in place, with the filters still one click away.",
      },
      {
        src: img.dFlow3,
        alt: "Statistics about interventions",
        title: "How are we doing?",
        text: "Priorities, trends, equipment and costs in one report, ready to export.",
      },
    ],
  },
  {
    slug: "fruture",
    name: "Fruture Studio",
    tag: "shows its work.",
    kind: "Agency website",
    group: "websites",
    summary: "An agency site that lets its client work talk.",
    lead: "An agency’s website has one job: show that it can build websites. So the projects take up most of the screen, and everything around them stays quiet.",
    ground: "#4d5a36",
    text: "#f4f7e4",
    cover: { src: img.fruture, alt: "Client work on the Fruture Studio website" },
    logo: { src: img.logoFruture, ground: "#1f1f1f" },
    facts: [
      ["Role", "Design and development"],
      ["When", "Jun 2024 to Jun 2025"],
    ],
    url: "https://www.fruture.studio/",
    work: [
      {
        src: img.dFruture1,
        alt: "Client projects on the Fruture Studio website",
        title: "The work comes first",
        text: "Each project gets a full card with the finished site in place and a link to see more.",
      },
      {
        src: img.dFruture2,
        alt: "The same list with another client project in view",
        title: "The list keeps your place",
        text: "Client names stay on the left while the projects scroll past, so you always know which one you’re looking at.",
      },
    ],
    result: {
      title: "I built 20+ client sites from start to finish.",
      text: "They’re made in Webflow, with CMS-driven pages, online stores and custom interactions. Clients also got style guides and component libraries, so their teams could keep the sites consistent.",
    },
  },
  {
    slug: "citizen",
    name: "Citizen Test Prep",
    tag: "for new Canadians.",
    kind: "Website and practice tests",
    group: "websites",
    summary: "Get ready for the Canadian citizenship test.",
    lead: "It helps newcomers prepare with practice tests, flashcards and study guides, in seven languages. The homepage has one main button, and it starts a free test.",
    ground: "#1f2063",
    text: "#eeeeff",
    cover: { src: img.citizen, alt: "Citizen Test Prep homepage" },
    logo: { src: img.logoCitizen, ground: "#ffffff" },
    facts: [
      ["Role", "Website design"],
      ["Languages", "Seven, at the top of the page"],
    ],
    url: "https://www.citizentestprep.ca/",
    work: [
      {
        src: img.dCitizen1,
        alt: "Citizen Test Prep homepage",
        title: "One clear first step",
        text: "The headline says what you get. The orange button gets you started. Everything else is a step quieter.",
      },
      {
        src: img.dCitizen2,
        alt: "Practice test result with next steps",
        title: "The result says what to do next",
        text: "The score comes first. Below it are the choices people have at that moment: try again, take the next test, or review the answers.",
      },
    ],
  },
  {
    slug: "phloxsite",
    name: "Phlox",
    tag: "for parents and fans.",
    kind: "Sports photography website",
    group: "websites",
    summary: "Find your game, then order the photos.",
    lead: "The public side of Phlox. Visitors come for one game and one player, so the site opens on action shots and takes them straight to the events.",
    ground: "#7d3470",
    text: "#fbeef6",
    cover: { src: img.phloxsite, alt: "Phlox homepage" },
    logo: { src: img.logoPhlox, ground: "#ffffff" },
    facts: [
      ["Role", "Requirements, UX and design"],
      ["With", "HNR Tech"],
    ],
    url: "https://sports.phloxphoto.com/",
    work: [
      {
        src: img.dPhlox1,
        alt: "Phlox homepage",
        title: "The photos do the selling",
        text: "One clear button to the events, and the schools Phlox already works with right after.",
      },
    ],
    result: {
      title: "The finished product helped the client win business.",
      text: "The website and the admin portal were designed together, so an event the office adds is an event visitors can find.",
    },
  },
  {
    slug: "weelock",
    name: "Weelock",
    tag: "you can click through.",
    kind: "Design system",
    group: "personal",
    summary: "A component library you can try in the browser.",
    lead: "Buttons, inputs, tabs, a calendar and more, each with its own page. It runs live in the browser, so you can see every state and click it.",
    ground: "#123556",
    text: "#eaf2fa",
    cover: { src: img.weelock, alt: "Button page" },
    logo: { src: img.logoWeelock, ground: "#ffffff" },
    facts: [
      ["Role", "Design system"],
      ["Type", "Personal project"],
    ],
    url: "https://weelock.netlify.app/",
    work: [
      {
        src: img.dWeelock1,
        alt: "Button page of the Weelock design system",
        title: "Every size and state, side by side",
        text: "Primary, secondary, neutral, danger and disabled, on one page.",
      },
      {
        src: img.dWeelock2,
        alt: "Input page of the Weelock design system",
        title: "Inputs that explain themselves",
        text: "Labels, hints and error messages have a set place, so forms read the same everywhere.",
      },
    ],
  },
  {
    slug: "studious",
    name: "Studious",
    tag: "for coding tests.",
    kind: "Product design",
    group: "personal",
    summary: "A coding test and hiring tool in one place.",
    lead: "Candidates get the question, the editor and the console on one screen, with the time left at the top. Recruiters get the answers in the same product.",
    ground: "#2a2148",
    text: "#f1ecff",
    cover: { src: img.studious, alt: "Coding question with editor" },
    logo: { src: img.logoStudious, ground: "#f3f1fd" },
    facts: [
      ["Role", "Product design"],
      ["Type", "Personal project"],
    ],
    work: [
      {
        src: img.dStudious1,
        alt: "Coding question with an editor and console",
        title: "Question, code and console together",
        text: "Nothing to switch between while the clock is running.",
      },
      {
        src: img.dStudious2,
        alt: "A candidate’s answers to screening questions",
        title: "Every answer in one place",
        text: "Recruiters read the answers, open the CV and move a candidate on from the same page.",
      },
    ],
  },
];

export const project = (slug: string) => projects.find((p) => p.slug === slug)!;
