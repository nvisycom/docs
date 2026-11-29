/**
 * Checks that every link into the generated API reference points at a page
 * the build produced, and that a `#fragment` on it names an id on that page.
 * starlight-links-validator cannot see starlight-openapi's pages, so
 * astro.config.ts excludes them from it; this covers the gap.
 *
 *     node scripts/check-api-links.ts    (after `npm run build`)
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const CONTENT = "src/content/docs";
const LINK = /\/developers\/api-reference\/[^\s)"'#>]*(?:#[^\s)"'>]+)?/g;

const files = readdirSync(CONTENT, { recursive: true, encoding: "utf8" })
	.filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
	.map((file) => join(CONTENT, file));

let broken = 0;
for (const file of files) {
	for (const [link] of readFileSync(file, "utf8").matchAll(LINK)) {
		const [path = link, fragment] = link.split("#");
		const page = join("dist", path, "index.html");
		if (!existsSync(page)) {
			console.error(`${file}: ${link} has no page in dist/`);
			broken++;
		} else if (
			fragment &&
			!readFileSync(page, "utf8").includes(`id="${fragment}"`)
		) {
			console.error(`${file}: ${link} has no #${fragment} on its page`);
			broken++;
		}
	}
}

if (broken > 0) process.exit(1);
console.log("Every API reference link resolves.");
