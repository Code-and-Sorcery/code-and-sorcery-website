import { SplashPage } from "@/components/pages/SplashPage";
import { JsonLd, studioGraph } from "@/components/site/JsonLd";
import { getDictionary } from "@/content/dictionaries";
import { pageMetadata } from "@/content/i18n";
import { splashCopy } from "@/content/labels";

const locale = "en" as const;
const dict = getDictionary(locale);

export const metadata = pageMetadata({
  title: `Code and Sorcery, ${dict.splash.tagline}`,
  description: dict.splash.subtitle,
  path: "/",
  locale,
  titleAbsolute: true,
});

export default function Page() {
  return (
    <>
      <JsonLd data={studioGraph()} />
      <SplashPage locale={locale} copy={splashCopy(dict)} />
    </>
  );
}
