/**
 * Validates an OpenAPI specification, by default ./openapi.json.
 *
 *   node scripts/check-openapi.ts [path]
 *
 * Exits non-zero when the document is invalid, so `make generate` can refuse
 * to replace a good specification with a broken one.
 */
import { compileErrors, validate } from "@readme/openapi-parser";

const path = process.argv[2] ?? "./openapi.json";
const result = await validate(path);

if (!result.valid) {
	console.error(compileErrors(result));
	process.exit(1);
}

for (const warning of result.warnings) {
	console.warn(`warning: ${warning.message}`);
}
console.log(`${path} is a valid ${result.specification} document.`);
