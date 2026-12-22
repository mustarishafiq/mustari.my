// Lists what still has to be confirmed before mustari.my goes public.
import { existsSync, readFileSync } from "node:fs";

const site = JSON.parse(readFileSync(new URL("../content/site.json", import.meta.url), "utf8"));
const inPublic = (p) => existsSync(new URL(`../public${p}`, import.meta.url));
const must = [];
const optional = [];

if (!site.emailConfirmed) must.push(`Confirm that ${site.email} receives mail, then set "emailConfirmed": true`);
if (!site.launched) must.push('Set "launched": true to allow search engines');
for (const key of ["resume", "portrait"]) {
  if (!site[key]) optional.push(`No ${key} added`);
  else if (!inPublic(site[key])) must.push(`${key} points to ${site[key]}, which is not in /public`);
}
for (const key of ["linkedin", "whatsapp"]) if (!site[key]) optional.push(`No ${key} link added`);

for (const m of must) console.log(`TO DO     ${m}`);
for (const o of optional) console.log(`OPTIONAL  ${o} (hidden on the page)`);
if (!must.length) console.log("Ready to publish.");
process.exit(must.length ? 1 : 0);
