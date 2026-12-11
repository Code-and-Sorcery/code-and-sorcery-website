import { CONTACT_EMAIL, SITE_URL, SOCIALS } from "@/content/i18n";

/**
 * Structured data for search engines, as a JSON-LD script. `<` is escaped so
 * no string in the data can close the script element early.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/**
 * The studio as another page names it: tied by @id to the full description on
 * the entrance, and named again, since a crawler reads each page on its own.
 */
export const ORGANIZATION_REF = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Code and Sorcery",
  url: SITE_URL,
};

/** The studio and the site, for the entrance in either language. */
export function studioGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: "Code and Sorcery",
        url: SITE_URL,
        logo: `${SITE_URL}/images/code-and-sorcery.png`,
        email: CONTACT_EMAIL,
        sameAs: [SOCIALS.org],
        founder: {
          "@type": "Person",
          name: "William Simon--Vezo",
          sameAs: [SOCIALS.github, SOCIALS.linkedin],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Code and Sorcery",
        url: SITE_URL,
        inLanguage: ["en", "fr"],
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}
