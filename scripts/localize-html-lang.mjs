/**
 * Every page shares the one root layout, which has to name a language before
 * it knows the route, so the export writes <html lang="en"> on the French
 * pages too. Correct the static documents under out/fr after the build, for
 * readers and crawlers that never run the page's scripts. In the browser,
 * app/layout.tsx sets the same attribute before paint and keeps it in step
 * across client-side navigation.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ROOT = new URL("../out/", import.meta.url).pathname;
const OPENING = '<html lang="en"';

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith(".html")) yield path;
  }
}

// /fr itself is exported beside the folder, as out/fr.html.
const files = [join(ROOT, "fr.html")];
for await (const file of htmlFiles(join(ROOT, "fr"))) files.push(file);

let changed = 0;
for (const file of files) {
  const html = await readFile(file, "utf8");
  if (!html.includes(OPENING)) {
    throw new Error(`No ${OPENING}> in ${file}: has the root layout changed?`);
  }
  await writeFile(file, html.replace(OPENING, '<html lang="fr"'));
  changed++;
}

console.log(`Set lang="fr" on ${changed} French pages.`);
