export type Skill = string;

export type Project = {
  title: string;
  description: string;
  href?: string;
  image?: string;
  tech: string[];
  highlight?: string;
  videoUrl?: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  bullets?: string[];
};

export type Service = {
  title: string;
  description: string;
};

export type SocialLink = {
  label: string;
  href: string;
  platform:
    | "github"
    | "x"
    | "twitter"
    | "linkedin"
    | "dribbble"
    | "behance"
    | "email"
    | "website";
};

export const siteConfig = {
  profile: {
    name: "Marvin Villaluz",
    tagline: "Entreprenuer and Full Stack Developer",
    bio: "I am Marvin Villaluz, An aspiring entreprenuer hoping to reshape the future of this world",
    location: "Based on the Philippines",
    avatarUrl: "/avatar-placeholder.png",
  },
  hero: {
    headline: "MARVIN VILLALUZ",
    subheadline:
      "I craft expressive interfaces where visual design, motion, and code blend into one experience.",
    primaryCta: "View projects",
    secondaryCta: "Contact",
  },
  skills: [
    "Product design",
    "Design systems",
    "Interaction design",
    "React",
    "Next.js",
    "TypeScript",
    "TailwindCSS",
    "Framer Motion",
    "Three.js",
  ] as Skill[],
  projects: [
    {
      title: "Project X",
      description: "Example Project",
      href: "#",
      image: "/projects/aurora-placeholder.jpg",
      tech: ["Next.js", "TailwindCSS", "Framer Motion"],
      highlight: "Concept UI / Frontend",
    },
    {
      title: "Project X",
      description: "Example Project",
      href: "#",
      image: "/projects/noir-placeholder.jpg",
      tech: ["Next.js", "TypeScript", "Stripe"],
      highlight: "Design & Frontend build",
    },
    {
      title: "Project X",
      description: "Example Project",
      href: "#",
      image: "/projects/nebula-placeholder.jpg",
      tech: ["Three.js", "React", "Lenis"],
      highlight: "Exploratory concept",
    },
  ] as Project[],
  experience: [
    {
      company: "Webmagic Studio",
      role: "Chief Executive Officer",
      period: "2025 — Present",
      location: "Remote",
      summary:
        "Creating websites for every business in need.",
      bullets: [
        "Shipped end‑to‑end experiences from research to production code.",
        "Led motion language and component system across multiple products.",
      ],
    },
    {
      company: "Independent",
      role: "Designer & Frontend Partner",
      period: "2023-2024",
      location: "Global",
      summary:
        "Collaborated with early‑stage teams to craft expressive brands and product interfaces.",
      bullets: [
        "Worked with startups on design systems and marketing sites.",
        "Helped teams translate Figma concepts into production‑ready code.",
      ],
    },
  ] as ExperienceItem[],
  services: [
    {
      title: "Product & interface design",
      description:
        "From first ideas to polished layouts, focusing on clarity, emotion and usability.",
    },
    {
      title: "Design systems",
      description:
        "Systems that scale across products: tokens, components and usage guidelines.",
    },
    {
      title: "Creative frontend",
      description:
        "Premium marketing sites and prototypes with motion, depth and narrative.",
    },
  ] as Service[],
  contact: {
    email: "marvinvillaluz112@gmail.com",
  },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/SRTECH112",
      platform: "github",
    },
    {
      label: "FaceBook",
      href: "https://www.facebook.com/Marvsraces.Carssss",
      platform: "facebook",
    },
    {
      label: "Youtube",
      href: "https://www.youtube.com/@VillaluzMarvinRacer112",
      platform: "youtube",
    },
    {
      label: "Email",
      href: "marvinvillaluz112@gmail.com",
      platform: "email",
    },
  ] as SocialLink[],
};

export type SiteConfig = typeof siteConfig;
