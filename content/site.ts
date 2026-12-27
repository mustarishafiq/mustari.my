import raw from "./site.json";

type Site = {
  url: string;
  /** false keeps the site out of search engines. */
  launched: boolean;
  email: string;
  emailConfirmed: boolean;
  /** Full profile URL. Hidden on the page while null. */
  linkedin: string | null;
  /** Full wa.me URL. Hidden on the page while null. */
  whatsapp: string | null;
  /** Path under /public, e.g. "/mustari-shafiq-resume.pdf". Hidden while null. */
  resume: string | null;
  /** Path under /public, e.g. "/mustari-shafiq-cutout.webp". Hidden while null. */
  portrait: string | null;
  /** Address of the public Sahut demo, ending in /demo. The button is hidden while null. */
  sahutDemo: string | null;
};

export const site: Site = raw;

export const person = {
  name: "Mustari Shafiq",
  positioning: "IT & Digital Solutions Leader",
  tagline: "Bridging business strategy, technology & execution.",
  description:
    "Mustari Shafiq is an IT and digital solutions leader working across IT management, project delivery, business analysis, consulting and hands-on implementation.",
  /** Shown under the title when the link is shared. */
  shareDescription:
    "I turn business challenges into digital solutions. See my experience, the systems I have worked on, and how to reach me.",
};
