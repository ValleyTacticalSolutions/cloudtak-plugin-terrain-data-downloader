// Every route must declare `security` (CloudTAK 14.21.1+ refuses to start otherwise).
// Run: node test/route-security.test.mjs
import fs from 'node:fs';
import assert from 'node:assert/strict';

const src = fs.readFileSync(new URL('../server/plugin-terrain-data-downloader.ts', import.meta.url), 'utf8');
const routes = src.match(/await schema\.(get|post|put|delete|patch)\(/g) || [];
assert.equal(routes.length, 8, 'expected 8 routes');
const secured = src.match(/security: Auth\.security\(\{ admin: true \}\),/g) || [];
assert.equal(secured.length, routes.length, 'every route must declare admin security');
console.log(`ok: ${routes.length} routes declare security`);
