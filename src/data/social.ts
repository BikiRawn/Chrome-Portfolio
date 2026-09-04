import type { SocialLink } from "@/types/content";

// Demo value — replace with a real address.
export const CONTACT_EMAIL = "hello@ethancarter.dev";

export const social: SocialLink[] = [
  {
    id: "s-github",
    platform: "github",
    label: "GitHub",
    handle: "@ethancarter",
    url: "https://github.com/ethancarter",
  },
  {
    id: "s-linkedin",
    platform: "linkedin",
    label: "LinkedIn",
    handle: "ethancarter",
    url: "https://www.linkedin.com/in/ethancarter",
  },
  {
    id: "s-upwork",
    platform: "upwork",
    label: "Upwork",
    url: "https://www.upwork.com/freelancers/ethancarter",
  },
  {
    id: "s-email",
    platform: "email",
    label: "Email",
    handle: CONTACT_EMAIL,
    url: `mailto:${CONTACT_EMAIL}`,
  },
  {
    id: "s-resume",
    platform: "resume",
    label: "Résumé",
    url: "/resume",
  },
];
