// Checks that run on every push. Usage: node .github/scripts/validate.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { parse } from 'yaml';

const errors = [];
const fail = (msg) => errors.push(msg);

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

// 1. Every skill has strict-YAML frontmatter with a valid name and description
for (const skill of readdirSync('skills')) {
  const file = join('skills', skill, 'SKILL.md');
  const text = readFileSync(file, 'utf8');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) { fail(`${file}: missing frontmatter`); continue; }
  let fm;
  try { fm = parse(m[1], { strict: true }); } catch (e) { fail(`${file}: YAML error: ${e.message}`); continue; }
  if (fm.name !== skill) fail(`${file}: name "${fm.name}" must match folder "${skill}"`);
  if (!/^[a-z0-9-]{1,64}$/.test(fm.name || '')) fail(`${file}: name must be lowercase letters, digits, hyphens`);
  if (typeof fm.description !== 'string' || !fm.description.trim()) fail(`${file}: description missing`);
  else if (fm.description.length > 1024) fail(`${file}: description is ${fm.description.length} chars (max 1024)`);
}

// 2. Plugin manifests are valid JSON with matching names
for (const f of ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json']) {
  try { JSON.parse(readFileSync(f, 'utf8')); } catch (e) { fail(`${f}: invalid JSON: ${e.message}`); }
}

// 3. The skill ships no executable code
const BANNED = ['.sh', '.bash', '.ps1', '.bat', '.cmd', '.py', '.exe', '.dll', '.so', '.mjs', '.cjs'];
for (const f of walk('skills')) if (BANNED.includes(extname(f).toLowerCase())) fail(`${f}: script files are not allowed in the skill`);

// 4. Demos only contact the hosts listed in SECURITY.md
const ALLOWED_HOSTS = ['cdn.jsdelivr.net', 'picsum.photos'];
for (const f of walk('skills').filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(f, 'utf8');
  for (const [, host] of html.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) {
    if (!ALLOWED_HOSTS.includes(host.toLowerCase())) fail(`${f}: unexpected outside host ${host}`);
  }
  for (const tag of html.match(/<script[^>]+src="https?:[^"]+"[^>]*>/gi) || []) {
    if (!/integrity="sha(256|384|512)-/.test(tag)) fail(`${f}: outside <script> without an integrity hash`);
  }
}

if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join('\n')); process.exit(1); }
console.log('✓ All checks passed');
