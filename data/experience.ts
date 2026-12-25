import type { Screenshot } from "@/data/projects";

export type Job = {
  // The job's own page is /experience/<slug>. Its screenshot lives at
  // public/media/experience/<slug>/1.webp, with a 1-sm.webp beside it.
  slug: string;
  role: string;
  company: string;
  companyUrl: string;
  location: string;
  dates: string;
  // What the company is.
  summary: string;
  // One sentence on what I do there.
  intro: string;
  screenshot: Screenshot;
  stack: string[];
  // Shown large, counting up when they scroll into view.
  figures: { value: number; suffix?: string; label: string }[];
  // The detail, shown only on the job's own page.
  groups: { label: string; points: string[] }[];
};

// Newest first. Each job is a short entry in the homepage Experience
// section and a full page at /experience/<slug>.
export const experience: Job[] = [
  {
    slug: "occasia",
    role: "Junior Developer (Volunteer)",
    company: "Occasia",
    companyUrl: "https://www.occasia.io",
    location: "London / Remote",
    dates: "Oct 2026 to present",
    summary:
      "An early-stage startup: a marketplace where event organisers find independent London venues, plus a dashboard where venues manage bookings and payments.",
    intro:
      "I'm rebuilding the venue dashboard in React, I build internal tools in Python, and I run the testing before each release.",
    screenshot: { page: "/", caption: "Occasia's public site" },
    stack: [
      "React",
      "JavaScript",
      "MUI",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "GitHub",
      "Claude Code",
    ],
    figures: [
      { value: 95, label: "steps in the release test guide I wrote" },
      { value: 90, label: "findings from my audit of the live product" },
      { value: 13, label: "priorities in the plan I gave the founders" },
      { value: 140, suffix: "+", label: "GitHub issues organised into 11 milestones" },
    ],
    groups: [
      {
        label: "Frontend",
        points: [
          "Redesigned the venue dashboard as a clickable prototype covering navigation, calendar, bookings, messages and settings. I'm delivering it in React as about 12 small pull requests, and the analytics page is already merged.",
        ],
      },
      {
        label: "Internal tools",
        points: [
          "Built an internal analytics dashboard from a sample of the product database, using Python, PostgreSQL, React and Docker, to show booking activity and venue engagement.",
          "Built an internal venue recommender on OpenStreetMap data for shortlisting London venues against an organiser's brief, a task previously done by hand.",
        ],
      },
      {
        label: "Testing and quality",
        points: [
          "Created the manual regression process for releases: a 95-step test guide, linked test cases, and bug and run logs covering booking, pricing and email flows.",
          "Audited the live product as both organiser and venue, recording 90 findings and turning them into a 13-item priority plan for the founders.",
          "Traced 16 reported booking and pricing bugs to 6 root causes.",
        ],
      },
      {
        label: "Planning and ways of working",
        points: [
          "Organised 140+ GitHub issues into 11 milestones, so the founder could follow progress by percentage complete.",
          "Use Claude Code and AI subagents for planning, building and testing, with changes going through pull request review.",
        ],
      },
      {
        label: "Teamwork",
        points: [
          "Work with the founder, backend lead, designer and product advisor across three time zones.",
        ],
      },
    ],
  },
];
