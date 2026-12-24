import { CONSULTATION } from "./consultation-config";

/** Public address of the site, with a slash at the end. Also update public/sitemap.xml and public/robots.txt when it changes. */
export const SITE_URL = "https://aftab515.github.io/healthbrandstudio/";
export const SITE_NAME = "HealthBrand Studio";
export const INSTAGRAM = "https://www.instagram.com/healthbrandofficial/";
export const FACEBOOK = "https://www.facebook.com/profile.php?id=61595028506214";
export const ORG_ID = `${SITE_URL}#organization`;

/** A WhatsApp link that opens a chat with this message already typed. */
export const wa = (msg: string) =>
  `https://wa.me/${CONSULTATION.whatsappNumber}?text=${encodeURIComponent(msg)}`;

/** Title, Google description and link preview for one page. path has no slash at the start. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }) {
  const image = `${SITE_URL}og-cover.jpg`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + path },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "HealthBrand Studio, healthcare branding agency in Faisalabad" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: SITE_URL + path }],
  };
}

/** Structured data: facts about a page in a form search engines can read. */
export const jsonLd = (data: object) => ({
  type: "application/ld+json",
  children: JSON.stringify({ "@context": "https://schema.org", ...data }),
});
