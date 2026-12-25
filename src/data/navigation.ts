export interface NavItem {
  label: string;
  index: string;
  href: string;
  indexPosition: "right" | "left";
}

export interface SocialLink {
  code: string;
  label: string;
  href: string;
}

export const SITE = {
  name: "soundtoothsc",
  titleSuffix: "soundtoothsc — Design & Communications",
  email: "contact@soundtoothsc.example",
  year: "2026",
};

export const MENU_ITEMS: NavItem[] = [
  { label: "HOME", index: "(01)", href: "/", indexPosition: "right" },
  { label: "WORK", index: "(02)", href: "/work", indexPosition: "right" },
  { label: "ABOUT", index: "(03)", href: "/about", indexPosition: "left" },
  {
    label: "CONTACT",
    index: "(04)",
    href: `mailto:${SITE.email}`,
    indexPosition: "left",
  },
];

export const FOOTER_LINKS = [
  { label: "ABOUT", href: "/about" },
  { label: "WORK", href: "/work" },
  { label: "CONTACT", href: `mailto:${SITE.email}` },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { code: "BE", label: "Behance", href: "https://www.behance.net/" },
  { code: "DB", label: "Dribbble", href: "https://dribbble.com/" },
  { code: "IG", label: "Instagram", href: "https://www.instagram.com/" },
  { code: "LI", label: "LinkedIn", href: "https://www.linkedin.com/" },
];
