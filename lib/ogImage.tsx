import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { getDictionary } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";

/** The size every link preview asks for: wide, at twice the 600px it shows. */
export const OG_SIZE = { width: 1200, height: 630 };

/**
 * The card a shared link unfurls into: the mark and the name on the house's
 * ink, under the entrance's two lights — orange down to the left, blue up to
 * the right. Drawn once at build time, one per language, by the og.png
 * routes. Set in the Noto Sans that next/og ships, since its
 * renderer reads no woff2 and Geist only lives here as woff2.
 */
export async function renderOgImage(locale: Locale) {
  const dict = getDictionary(locale);
  const mark = await readFile(
    join(process.cwd(), "public/images/code-and-sorcery.png"),
  );
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 96px",
          gap: 64,
          background: "#070e18",
          backgroundImage:
            "radial-gradient(circle at 0% 100%, rgba(255,138,60,0.30), rgba(255,138,60,0) 55%), radial-gradient(circle at 100% 0%, rgba(97,166,195,0.32), rgba(97,166,195,0) 60%)",
          color: "#f5f8fb",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og draws plain <img> */}
        <img src={markSrc} width={260} height={260} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, letterSpacing: -2, lineHeight: 1 }}>
            Code and Sorcery
          </div>
          <div style={{ fontSize: 34, color: "#c3cfdc", lineHeight: 1.3 }}>
            {dict.splash.tagline}
          </div>
          <div
            style={{
              marginTop: 16,
              fontSize: 24,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#ff8a3c",
            }}
          >
            codeandsorcery.fr
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
