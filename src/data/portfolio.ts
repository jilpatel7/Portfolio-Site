export const profile = {
  name: "Jil Patel",
  image: "/jil-patel.jpg",
  email: "pateljil8244@gmail.com",
  phone: "+919979442145",
  displayPhone: "+91 99794 42145",
  linkedin: "https://www.linkedin.com/in/jil-patel-05a520233/",
  resume: "/jil_patel.pdf",
};

export const certifications = [
  {
    id: "aws-cloud-essentials",
    title: "AWS Knowledge: Cloud Essentials",
    issuer: "Amazon Web Services",
    category: "CLOUD FOUNDATIONS",
    description:
      "Cloud fundamentals, backed by AWS Cloud Practitioner Essentials training.",
    date: "2026-11-27",
    dateLabel: "Completed",
    displayDate: "November 27, 2026",
    url: "https://www.credly.com/badges/0be8c0e2-685e-4afb-b605-a7049b7b07f8/public_url",
    badge: "/certifications/aws-cloud-essentials-badge.png",
    certificate: "/certifications/aws-cloud-essentials-certificate.pdf",
    certificateFormat: "pdf",
    certificateTitle: "AWS Cloud Practitioner Essentials",
    theme: "aws",
  },
  {
    id: "databricks-fundamentals",
    title: "Databricks Fundamentals",
    issuer: "Databricks",
    category: "DATA & ANALYTICS",
    description: "Academy accreditation in Databricks Fundamentals.",
    date: "2026-11-20",
    dateLabel: "Issued",
    credentialId: "201079442",
    displayDate: "November 20, 2026",
    url: "https://credentials.databricks.com/3c7e15b8-8ef3-40ac-b28f-9691c7859e56",
    badge: "/certifications/databricks-fundamentals-badge.png",
    certificate: "/certifications/databricks-fundamentals-certificate.png",
    certificateFormat: "image",
    certificateTitle: "Academy Accreditation - Databricks Fundamentals",
    theme: "databricks",
  },
] as const;

export const testimonials = [
  {
    name: "James Keeble",
    role: "Building Acquisity.ai",
    image: "/testimonials/james-keeble.jpeg",
    date: "2026-11-19",
    displayDate: "November 19, 2026",
    quote:
      "I managed Jil at Acquisity and really enjoyed working with him. He's reliable, takes real ownership of his work and always thinks things through before diving in. If something didn't make sense he'd ask, and he wasn't shy about flagging things I'd missed, which I appreciated more than he probably knew. On top of his own work he was always happy to help the rest of the team out. He's a great developer and a genuinely good guy, and I'd happily work with him again.",
  },
  {
    name: "Ben Ford",
    role: "AI Architect",
    image: "/testimonials/ben-ford.png",
    date: "2026-10-27",
    displayDate: "October 27, 2026",
    quote:
      "I worked with Jil for several months on a complex changing project. He always delivered consistently high quality output and was a pleasure to have on the team!",
  },
];

export { projects, type Project } from "./projects";

export const skillGroups = [
  {
    title: "Interfaces that feel right",
    label: "FRONTEND",
    skills: [
      "React",
      "Next.js",
      "Vue.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "The systems behind the screen",
    label: "BACKEND & APIS",
    skills: [
      "Node.js",
      "Express",
      "Python",
      "Flask",
      "tRPC",
      "GraphQL",
      "REST APIs",
    ],
  },
  {
    title: "Data, with a solid foundation",
    label: "DATABASES & STATE",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Drizzle ORM",
      "SQLAlchemy",
      "TanStack Query",
      "Redux Toolkit",
      "Pinia",
    ],
  },
  {
    title: "Workflows that keep moving",
    label: "REAL-TIME & AUTOMATION",
    skills: [
      "Socket.IO",
      "BullMQ",
      "Celery",
      "RabbitMQ",
      "Inngest",
      "AI SDK",
      "Cron jobs",
    ],
  },
];

export const journey = [
  {
    kind: "work",
    date: "JAN 2024 TO PRESENT",
    title: "Software Engineer",
    organization: "eSparkBiz Technologies",
    detail: "Ahmedabad, Gujarat",
    description:
      "Building full-stack applications across SaaS, AI-powered sales, hospitality, customer experience, and healthcare. Working across responsive interfaces, APIs, databases, and real-time workflows.",
  },
  {
    kind: "training",
    date: "5-MONTH TRAINING",
    title: "Full Stack Development",
    organization: "eSparkBiz Technologies",
    detail: "Practical training",
    description:
      "Hands-on full-stack development training, building the foundations for creating web interfaces and the services behind them.",
  },
  {
    kind: "education",
    date: "2020 TO 2024",
    title: "B.E. in Computer Science",
    organization: "Government Engineering College, Patan",
    detail: "CGPA 9.24 / 10",
    description:
      "A foundation in data structures, algorithms, object-oriented programming, database systems, and operating systems.",
  },
];
