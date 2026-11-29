export type ProjectCapability = { title: string; description: string };
type ProjectBase = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  role: string;
  audience: string;
  context: string;
  stack: string[];
  contributions: string[];
  capabilities: ProjectCapability[];
};
export type PublicProject = ProjectBase & {
  kind: "public";
  website: string;
  domain: string;
  screenshots: {
    cover: string;
    feature: string;
    mobile: string;
    featureCaption: string;
  };
};
export type Project = PublicProject | (ProjectBase & { kind: "private" });

export const projects: Project[] = [
  {
    slug: "acquisity",
    name: "Acquisity",
    category: "AI & SALES AUTOMATION",
    summary:
      "Connecting outreach, customer conversations, and the work that follows a sale.",
    description:
      "Acquisity brings customer acquisition and sales operations into a shared platform for service businesses. Its CRM connects outreach, buyer conversations, appointments, deal history, and payments, with AI agents supporting prospecting and follow-up.",
    stack: [
      "Next.js",
      "TypeScript",
      "tRPC",
      "PostgreSQL",
      "Drizzle ORM",
      "TanStack Query",
      "Inngest",
      "AI SDK",
    ],
    contributions: [
      "Developed CRM features for contacts, companies, deal pipelines, tasks, and customer communications.",
      "Built AI-powered workflows for lead qualification, follow-ups, meeting scheduling, and sales call analysis.",
      "Implemented type-safe APIs, background jobs, and workspace-based access controls.",
      "Supported white-label workspaces with configurable branding, tools, and features.",
    ],
    kind: "public",
    role: "Full-stack development",
    audience: "Service businesses & sales teams",
    context:
      "Sales teams need to carry context from an initial conversation through to a booked call, a closed deal, and the next handoff. Acquisity brings those stages together.",
    website: "https://www.acquisity.ai/",
    domain: "acquisity.ai",
    capabilities: [
      {
        title: "Customer context",
        description:
          "A shared CRM brings messages, calls, notes, appointments, and deals into the customer relationship.",
      },
      {
        title: "AI-assisted outreach",
        description:
          "Cold email and qualification agents help teams reach potential buyers and arrange conversations.",
      },
      {
        title: "Connected handoffs",
        description:
          "Workflows connect sales activity with payment tracking and the steps that follow a purchase.",
      },
    ],
    screenshots: {
      cover: "/projects/acquisity-hero.webp",
      feature: "/projects/acquisity-detail.webp",
      mobile: "/projects/acquisity-mobile.webp",
      featureCaption:
        "The public platform overview connects customer acquisition, sales, payments, and follow-through.",
    },
  },
  {
    slug: "jurnii",
    name: "Jurnii",
    category: "UX & COMMERCIAL INTELLIGENCE",
    summary:
      "Making customer experience and competitive intelligence easier to act on.",
    description:
      "Jurnii provides commercial intelligence for iGaming operators. Its UX and competitor-intelligence products help teams understand player journeys, compare experiences, and monitor competitor propositions. My contributions focused on Jurnii UX and Jurnii 360.",
    stack: ["Next.js", "T3 Stack", "GraphQL", "TypeScript"],
    contributions: [
      "Developed features presenting UX analysis, customer journey insights, and competitor comparisons.",
      "Integrated GraphQL APIs for benchmarking results, competitor promotions, and market intelligence.",
      "Supported workflows for identifying usability gaps and prioritizing experience improvements.",
    ],
    kind: "public",
    role: "Frontend & API integration",
    audience: "iGaming operators",
    context:
      "Experience research and competitor tracking can leave teams with disconnected information. Jurnii organizes those signals to support more informed commercial decisions.",
    website: "https://www.jurnii.io/",
    domain: "jurnii.io",
    capabilities: [
      {
        title: "Jurnii UX",
        description:
          "Experience audits examine player journeys, usability, trust, and friction to identify areas for improvement.",
      },
      {
        title: "Jurnii 360",
        description:
          "Competitor proposition and promotion tracking gives commercial teams a view of changes across their market.",
      },
      {
        title: "Decision support",
        description:
          "Structured benchmarking and intelligence help teams compare findings and prioritize their next steps.",
      },
    ],
    screenshots: {
      cover: "/projects/jurnii-hero.webp",
      feature: "/projects/jurnii-detail.webp",
      mobile: "/projects/jurnii-mobile.webp",
      featureCaption:
        "The current public product overview presents Jurnii UX and the wider intelligence platform.",
    },
  },
  {
    slug: "cico-pms",
    name: "CICO",
    category: "HOSPITALITY & PROPERTY MANAGEMENT",
    summary:
      "Reservations, front-desk operations, and payments in one connected workspace.",
    description:
      "CICO is a property management platform for hotels, motels, and RV parks. It combines reservation calendars, front-desk tasks, housekeeping, rates, channel synchronization, and payments so staff can manage day-to-day property operations in one place.",
    stack: [
      "Vue.js 3",
      "Pinia",
      "Python",
      "Flask",
      "PostgreSQL",
      "Socket.IO",
      "Celery",
      "RabbitMQ",
      "Docker",
    ],
    contributions: [
      "Developed interactive booking calendars and dashboards with real-time Socket.IO updates.",
      "Integrated Stripe and Authorize.Net payments.",
      "Integrated Channex to synchronize reservations, rates, and availability across booking channels.",
      "Implemented REST APIs, JWT authentication, role-based access, and background workflows.",
    ],
    kind: "public",
    role: "Full-stack development",
    audience: "Hotels, motels & RV parks",
    context:
      "A reservation affects availability, staff tasks, guest payments, and booking channels. Property teams need those moving parts to stay connected as the day changes.",
    website: "https://mycico.com/",
    domain: "mycico.com",
    capabilities: [
      {
        title: "Reservation operations",
        description:
          "Calendar and front-desk tools organize stays, room assignments, arrivals, and departures.",
      },
      {
        title: "Availability & distribution",
        description:
          "Room rates, inventory, and booking-channel connections help properties coordinate their availability.",
      },
      {
        title: "Payments & housekeeping",
        description:
          "Guest folios, payments, housekeeping assignments, and reporting support the work around each stay.",
      },
    ],
    screenshots: {
      cover: "/projects/cico-pms-hero.webp",
      feature: "/projects/cico-pms-detail.webp",
      mobile: "/projects/cico-pms-mobile.webp",
      featureCaption:
        "CICO’s public website introduces a sample-property demo and its front-desk workflows.",
    },
  },
  {
    slug: "hexitime",
    name: "Hexitime",
    category: "KNOWLEDGE SHARING & COMMUNITY",
    summary: "Helping people exchange expertise, with time as the currency.",
    description:
      "Hexitime is a knowledge-sharing marketplace where people offer skills, request help, and exchange expertise using time credits. It supports collaboration within organizations and across professional networks, including healthcare and education.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    contributions: [
      "Developed responsive interfaces for knowledge sharing, skill exchange, and collaboration.",
      "Built reusable, typed React components for consistent application screens.",
    ],
    kind: "public",
    role: "Frontend development",
    audience: "Professional communities & organizations",
    context:
      "Useful expertise can be difficult to find inside an organization. Hexitime gives people a place to offer what they know, ask for help, and exchange time.",
    website: "https://hexitime.com/",
    domain: "hexitime.com",
    capabilities: [
      {
        title: "Offer & request expertise",
        description:
          "Members share skills they can offer and describe the knowledge or support they need.",
      },
      {
        title: "Exchange time",
        description:
          "Helping others earns time credits that members can use to request expertise in return.",
      },
      {
        title: "Build connections",
        description:
          "Search, collaboration threads, and network insights help organizations connect people around shared needs.",
      },
    ],
    screenshots: {
      cover: "/projects/hexitime-hero.webp",
      feature: "/projects/hexitime-detail.webp",
      mobile: "/projects/hexitime-mobile.webp",
      featureCaption:
        "Hexitime’s public website explains how members offer expertise, make connections, and exchange time.",
    },
  },
  {
    slug: "healthcare-wellness",
    name: "Healthcare & Wellness",
    category: "HEALTHCARE & BACKGROUND WORKFLOWS",
    summary: "Helping everyday medication routines stay on track.",
    description:
      "A medication management application with scheduled reminders, adherence tracking, and visual reporting.",
    stack: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "MySQL",
      "BullMQ",
      "Nodemailer",
    ],
    contributions: [
      "Developed medication schedules and adherence tracking.",
      "Implemented visual charts of taken and missed doses, with weekly and custom reports.",
      "Automated email reminders through cron jobs, BullMQ, and Nodemailer.",
      "Managed application state with Redux Toolkit and persisted records in MySQL.",
    ],
    kind: "private",
    role: "Full-stack development",
    audience: "Medication management",
    context:
      "Medication schedules, reminders, and adherence records need to work together to support an everyday routine.",
    capabilities: [
      {
        title: "Medication schedules",
        description:
          "Schedules and reminders support daily medication routines.",
      },
      {
        title: "Adherence reporting",
        description:
          "Charts and reports show taken and missed doses over time.",
      },
      {
        title: "Background reminders",
        description:
          "Queued jobs and scheduled emails support automated reminders.",
      },
    ],
  },
];
