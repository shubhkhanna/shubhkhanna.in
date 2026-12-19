// All site copy lives here. Edit this file to change what the page says.

export const profile = {
  name: "Shubh Khanna",
  handle: "~/shubh-khanna",
  eyebrow: "// Software Development Engineer 2 · Bengaluru",
  headline: ["Full-stack engineering.", "Applied AI.", "Systems that scale."],
  intro:
    "I'm Shubh. I build web and mobile products across fintech, CRM, real-time analytics, health and AI-powered automation. Currently at UST Global, working for Philips.",
};

export const nav = [
  { href: "#work", label: "work" },
  { href: "#projects", label: "projects" },
  { href: "#stack", label: "stack" },
  { href: "#contact", label: "contact" },
];

export const jobs = [
  {
    when: "Nov 2024 – now",
    tag: "(HEAD → main)",
    title: "Software Development Engineer 2 · UST Global (Philips)",
    points: [
      "Built an internal CRM in React, TypeScript and Redux Toolkit with role-based access, activity timelines and order workflows.",
      "Shipped Node.js/Express analytics APIs for payments, revenue and refunds on MySQL.",
      "Unified conversion tracking across Mixpanel, GA, Meta Pixel and Conversions API with event deduplication.",
      "Cut JavaScript bundle size by 22% and automated deploys with GitHub Actions, S3 and CloudFront.",
      "Built core Uvi Health features, including iOS subscriptions.",
    ],
  },
  {
    when: "Jun 2023 – Nov 2024",
    title: "Software Development Engineer · CASHe, Hyderabad",
    points: [
      "Built a reusable loan-campaign platform: 30% less development overhead, 40% less code duplication.",
      "Delivered IRCTC Buy Now Pay Later booking with PhonePe and Razorpay: 37% more successful transactions.",
      "Improved app performance by 20%, reduced Android ANRs and added CI/CD and product analytics.",
    ],
  },
  {
    when: "2023",
    tag: "(init commit)",
    title: "B.Tech, Computer Science · DIT University, Dehradun",
    points: [],
  },
];

export const projects = [
  {
    dir: "atomicplayer/",
    when: "Jul – Sep 2026",
    title: "AtomicPlayer: cloud video and real-time analytics",
    body: "Distributed video streaming with a telemetry pipeline for playback and retention, sub-second analytical queries and an embeddable TypeScript SDK built on HLS.js.",
    tags: "TypeScript · Fastify · Next.js · ClickHouse · Redis · Pub/Sub · Cloud Run",
  },
  {
    dir: "ai-sales-crm/",
    when: "Apr – Jun 2026",
    title: "AI conversational sales and omnichannel CRM",
    body: "Multi-tenant, event-driven CRM that qualifies leads over voice, SMS and email, removing over 80% of initial manual outreach. AI document checks cut KYC qualification from two days to under three minutes.",
    tags: "Node.js · React · PostgreSQL · Redis/Bull · OpenAI · Retell AI · Twilio · S3",
  },
];

export const stack = [
  ["languages", "TypeScript, JavaScript, Python, C++"],
  ["frontend", "React, Next.js, React Native, Redux Toolkit, Jest"],
  ["backend", "Node.js, Fastify, Express, REST APIs"],
  ["data", "PostgreSQL, MySQL, MongoDB, Redis"],
  ["infra", "AWS, Google Cloud, Docker, GitHub Actions"],
];

export const contact = {
  heading: "Let's build something.",
  links: [
    {
      label: "email",
      text: "khannashubh2001@gmail.com",
      href: "mailto:khannashubh2001@gmail.com",
    },
    {
      label: "github",
      text: "github.com/shubhkhanna",
      href: "https://github.com/shubhkhanna",
    },
    {
      label: "linkedin",
      text: "linkedin.com/in/shubhkhanna",
      href: "https://www.linkedin.com/in/shubhkhanna/",
    },
  ],
};
