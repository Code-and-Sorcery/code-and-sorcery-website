import { LegalDoc } from "@/components/site/LegalDoc";
import { getDictionary } from "@/content/dictionaries";
import { pageMetadata } from "@/content/i18n";

const locale = "en" as const;
const dict = getDictionary(locale);
const doc = dict.legal.lancePrivacy;
const sibling = dict.legal.lanceTerms;

export const metadata = pageMetadata({
  title: `Lancé, ${doc.title}`,
  description: doc.lead,
  path: "/lance/privacy",
  locale,
});

export default function Page() {
  return (
    <LegalDoc
      doc={doc}
      dict={dict}
      locale={locale}
      appSlug="lance"
      sibling={{ title: sibling.title, path: "/lance/terms" }}
    />
  );
}
