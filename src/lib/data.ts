export const profile = {
  name: "Emmanuel Oyenuga",
  title: "Software Engineer",
  location: "Winnipeg, Manitoba, Canada",
  email: "oyenugadeji@gmail.com",
  github: "https://github.com/donrillycodes",
  linkedin: "https://www.linkedin.com/in/emmanueladedejioyenuga/",
  tagline: "I build cross-platform apps and full-stack products that solve real problems.",
  bio: [
    "I'm a software engineer based in Winnipeg, Manitoba, focused on building cross-platform and native applications that ship — from mobile apps in the hands of real users to full-stack web platforms running in production.",
    "My recent work centers on React Native, TypeScript, and Next.js, backed by Firebase and Node.js services. I care about clean architecture, real-world usability, and building things people actually rely on — not just demos.",
    "Outside of code, I write — short essays and poems that live in the Writing section of this site.",
  ],
  skills: [
    "React Native",
    "TypeScript / JavaScript",
    "Next.js / React",
    "Python",
    "Node.js",
    "Firebase (Auth, Firestore, Storage)",
    "Stripe / Payments Integration",
    "Android (native)",
    "REST APIs",
    "Git / GitHub",
  ],
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string[];
  stats?: { label: string; value: string }[];
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
  featured: boolean;
  imageSlot: string;
};

export const projects: Project[] = [
  {
    slug: "givhive",
    name: "GivHive",
    tagline: "Connecting food donors with Winnipeg's verified charities",
    description: [
      "GivHive is a full-stack donation platform live in Winnipeg that connects everyday donors directly with verified local food charities — no middlemen, no paperwork.",
      "Donors can browse vetted NGOs, pledge surplus food, or make secure cash donations through Stripe. NGOs get a complete management dashboard to track pledges, manage donor relationships, and run campaigns with role-based team access.",
      "Built as a TypeScript monorepo with a Next.js web dashboard and a dedicated backend package, deployed and running live on Vercel.",
    ],
    stats: [
      { label: "Meals facilitated", value: "500+" },
      { label: "Verified NGOs", value: "12" },
      { label: "Platform fee for donors", value: "$0" },
    ],
    tech: ["TypeScript", "Next.js", "Node.js", "Stripe", "Monorepo"],
    liveUrl: "https://foodshare-web-fawn.vercel.app",
    githubUrl: "https://github.com/donrillycodes/givhive",
    featured: true,
    imageSlot: "givhive-dashboard.png",
  },
  {
    slug: "elevateu",
    name: "ElevateU",
    tagline: "Mentor-mentee mobile platform for career growth",
    description: [
      "ElevateU is a cross-platform mobile app that connects mentors and mentees, streamlining communication and supporting professional development.",
      "It handles mentor/mentee matching, real-time chat, profile creation, session scheduling, and resource sharing — all built on a modular, MVVM-inspired architecture for maintainability.",
      "Authentication and data are powered by Firebase (Auth, Firestore, Storage), with a React Native frontend using the Context API for state management.",
    ],
    tech: ["React Native", "Firebase Auth", "Firestore", "Context API"],
    githubUrl: "https://github.com/donrillycodes/ElevateU",
    featured: true,
    imageSlot: "elevateu-screens.png",
  },
];
