import { renderOgImage } from "@/lib/ogImage";

// Required by `output: export`: drawn once, at build time, and written out
// under its .png name so the host serves it as an image.
export const dynamic = "force-static";

export function GET() {
  return renderOgImage("en");
}
