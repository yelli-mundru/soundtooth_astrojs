export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Branding",
    description:
      "Identity systems, custom typography, packaging direction, and tonal voice designed to stand out on shelves and screens.",
  },
  {
    number: "02",
    title: "Print",
    description:
      "Editorial lookbooks, tactile packaging, retail collateral, and art-directed production specifications.",
  },
  {
    number: "03",
    title: "Digital Design",
    description:
      "High-converting e-commerce storefronts, marketing flagships, and cohesive multi-platform design systems.",
  },
  {
    number: "04",
    title: "Development",
    description:
      "Performance-first Astro builds, fluid motion choreography, accessible interactions, and clean maintainable code.",
  },
  {
    number: "05",
    title: "Strategy",
    description:
      "Brand positioning, information architecture, launch storytelling, and product-market narrative clarity.",
  },
];

export const VALUES: ValueItem[] = [
  {
    title: "Co-Owners",
    description: "We treat every launch like our own equity is on the table.",
  },
  {
    title: "Driven",
    description: "Obsessive about typography, motion curves, and measurable outcomes.",
  },
  {
    title: "Adaptable",
    description: "Built for founders moving fast — from day-one decks to global rebrands.",
  },
  {
    title: "Collaborative",
    description: "Zero black-box reveals. Tight loops with your team from discovery to ship.",
  },
];

export const LEADERSHIP: TeamMember[] = [
  { name: "Arjun Rao", role: "Founder & Creative Director", focus: "Brand Systems" },
  { name: "Elena Brooks", role: "Managing Partner", focus: "Strategy & Growth" },
];

export const CORE_TEAM: TeamMember[] = [
  { name: "Maya Lin", role: "Design Lead", focus: "Identity" },
  { name: "Devon Carter", role: "Principal Engineer", focus: "Astro & Motion" },
  { name: "Sofia Patel", role: "Senior Art Director", focus: "Packaging" },
  { name: "Liam O'Connor", role: "UI/UX Designer", focus: "E-Commerce" },
  { name: "Nadia Kim", role: "Brand Strategist", focus: "Research" },
  { name: "Tomas Rivera", role: "Creative Developer", focus: "GSAP & CSS" },
  { name: "Hannah Wright", role: "Print Producer", focus: "Collateral" },
  { name: "Kieran Shah", role: "Systems Designer", focus: "Tokens" },
];

export const AWARDS: string[] = [
  "Awwwards",
  "CSS Winner",
  "CSS Design Awards",
  "A' Design Award",
  "International Visual Identity Awards",
  "Indigo Design Award",
];
