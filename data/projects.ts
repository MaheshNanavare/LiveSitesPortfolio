import type { Figure } from "@/data/experience";

export type Screenshot = {
  // Path on the live site, shown in the browser frame's address bar.
  page: string;
  caption: string;
};

export type Project = {
  // Screenshots live at public/media/projects/<slug>/<1|2|3>.webp, with a
  // 640px-wide <n>-sm.webp beside each for the folder cards. Missing files
  // render as a placeholder naming the path. A <n>-before.webp of the
  // same page on the old site adds Before / After buttons to that
  // screenshot. A <n>-concept.webp of a design concept adds a third,
  // giving Before / My concept / Live now.
  slug: string;
  name: string;
  role: string;
  // Left out for an internal tool, which has no public address.
  liveUrl?: string;
  repoUrl?: string;
  description: string;
  // More detail, shown only on the project's own page.
  stack?: string[];
  figures?: Figure[];
  groups?: { label: string; points: string[] }[];
  // Small print under the screenshots, such as a map credit.
  credit?: string;
  screenshots: [Screenshot, Screenshot, Screenshot];
  // What the old site was, used in the compare hint and Before alt text.
  before?: string;
  placeholder?: boolean;
};

// Only list projects that are actually deployed and live, or in use.
// Add a new entry here once a project is live — remove the
// placeholders as real ones replace them.
export const projects: Project[] = [
  {
    // Rules from the owner's brief: don't name the founder, organisers or
    // clients; no real enquiries, emails, notes or contact statuses in
    // screenshots (the search shown is invented); don't claim time saved or
    // business results; credit OpenStreetMap wherever a map shows.
    slug: "venue-scout",
    name: "Venue Scout",
    role: "Internal tool for Occasia",
    description:
      "An internal web tool that helps the founder of Occasia, a London venue booking platform, turn an event organiser's enquiry into a shortlist of venues and a draft reply. Before it, that meant reading each email, searching for suitable places, checking details, writing a reply and remembering who had been contacted.",
    screenshots: [
      { page: "/", caption: "Venues ranked for a sample enquiry" },
      { page: "/", caption: "Reading the enquiry" },
      { page: "/planner", caption: "Planning a visit" },
    ],
    credit:
      "Sample enquiry. Map data © OpenStreetMap contributors. Food hygiene ratings: Food Standards Agency.",
    stack: [
      "Python",
      "FastAPI",
      "SQLite",
      "Jinja",
      "JavaScript",
      "Leaflet",
      "pytest",
      "Playwright",
    ],
    figures: [
      { value: 23400, label: "venues, roughly, across all 32 boroughs and the City of London" },
      { value: 14000, label: "or so linked to official food hygiene ratings" },
      { value: 3750, label: "or so with details read from their own websites" },
      { value: 2300, suffix: "+", label: "automated tests" },
    ],
    groups: [
      {
        label: "Find venues",
        points: [
          "Paste an enquiry, and the tool reads the event type, guests, date, area, budget and needs.",
          "It ranks matching venues, shows how each score is worked out and drafts the reply. It never sends email itself.",
        ],
      },
      {
        label: "Keep track",
        points: [
          "Open enquiries stay saved with their picks, reply deadlines and the venues asked.",
          "Every venue is on a map and in one table, with notes, follow-ups due and the facts a person has checked.",
        ],
      },
      {
        label: "Plan a visit",
        points: [
          "Draws a walking route past nearby venues that uses their opening hours and starts and ends at a station.",
        ],
      },
      {
        label: "Results you can trust",
        points: [
          "Reading and ranking use clear rules, not an AI model, so every result can be explained.",
          "Facts from websites are marked unverified until a person checks them.",
          "I tested the ranking against real shortlists the founder had made by hand.",
        ],
      },
      {
        label: "How it runs",
        points: [
          "On the founder's own Windows PC, with one-click start, daily backups and no paid services or API keys.",
          "New venue data can be installed without losing the founder's own work.",
          "Data comes from OpenStreetMap, postcodes.io, the Food Standards Agency and a polite website crawler that follows robots.txt.",
        ],
      },
    ],
  },
  {
    slug: "baguley-athletic",
    name: "Baguley Athletic FC",
    role: "Volunteer rebuild",
    liveUrl: "https://www.baguleyathletic.co.uk",
    before: "Wix site",
    description:
      "Volunteer rebuild of a football club's site: migrated off Wix/Ionos to a static Cloudflare Pages build, cutting projected annual hosting cost from ~£118 to ~£10, and integrated FA Full-Time fixture and results feeds so match data updates automatically.",
    screenshots: [
      { page: "/", caption: "Home" },
      { page: "/fixtures", caption: "Fixtures from the FA Full-Time feed" },
      { page: "/story", caption: "Club story" },
    ],
  },
  {
    slug: "chetacare",
    name: "Chetacare",
    role: "Frontend build",
    liveUrl: "https://chetacare.com",
    description:
      "Frontend build for a Nigerian nonprofit, translating Figma designs into modular React components with Next.js and Tailwind CSS, with cross-browser and mobile-first testing to catch visual bugs before release.",
    screenshots: [
      { page: "/", caption: "Home" },
      { page: "/about", caption: "About" },
      { page: "/blog", caption: "Blog" },
    ],
  },
  {
    slug: "obuyisi",
    name: "Obuyisi bw'Omu Initiative",
    role: "Volunteer frontend",
    liveUrl: "https://obuyisibwomuinitiative.org",
    before: "WordPress site",
    description:
      "Volunteer frontend work for a Ugandan nonprofit: built a new page and entry form for their story competition, standardised formatting across existing pages, and fixed broken donation and social links.",
    screenshots: [
      { page: "/", caption: "Home" },
      { page: "/support-a-project/", caption: "Support a project" },
      { page: "/donate/", caption: "Donate" },
    ],
  },
  {
    // Shown with the owner's written permission (25 Oct 2026): design only,
    // the live site's code and content are his. Don't name him on the site.
    slug: "salsa-souls",
    name: "Salsa Souls",
    role: "Volunteer design concept",
    liveUrl: "https://www.salsasouls.co.uk",
    before: "old site",
    description:
      "Volunteer design concept for a Bristol salsa school, September 2026. I designed a new look for the school's website as a working demo, using its existing content. The owner chose to keep WordPress and later updated his site himself, using some ideas from the concept. I did the design only; the live site's code and content are his.",
    screenshots: [
      { page: "/", caption: "Home page" },
      { page: "/", caption: "Class times and venues" },
      { page: "/beginner-salsa-classes/", caption: "New beginners" },
    ],
  },
];

// Small cards under the project folders, without pages of their own. The
// unreleased game above them has one, app/projects/rex-sapiens/page.tsx.
export const sideProjects = [
  {
    name: "PseudoChess",
    liveUrl: "https://apps.microsoft.com/detail/9nnx2f9dwkh1",
    thumb: "/media/projects/pseudochess/1-sm.webp",
    description:
      "Chess turned upside down: lose every piece, or get checkmated, to win. If you can capture, you must.",
    linkText: "Get it from the Microsoft Store",
  },
  {
    name: "Dino Escape",
    liveUrl: "https://uob-comsm0166.github.io/2025-group-13",
    thumb: "/media/projects/dino-escape/1-sm.webp",
    description: "A retro browser game I built with my university group in plain JavaScript.",
    linkText: "Play it in your browser",
  },
];
