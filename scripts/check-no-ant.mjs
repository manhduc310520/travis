// The docs site is FABi's own: no Ant name anywhere a reader can see it, text or code
// (user 2026-12-11: "bỏ ant đi", no migration page). Unlike check:brand, inline code and code blocks count
// too, and it needs no antd source, so CI runs it on every pull request.
//
// What a reader sees, and so what is scanned:
// - the hand-written pages (src/**/*.mdx): the whole file;
// - example code (src/**/demo/**/*.{tsx,ts,jsx}): the whole file, comments included, since the code box
//   shows it as written;
// - stories and page components (other src/**/*.{tsx,ts}): everything but comments, which are not shown.
// Not scanned: src/_dumi and src/shims (site helpers and stand-ins, never shown as text), the raw demo
// descriptions (src/**/demo/*.md: the generator reads them, the stories hold the shown text) and
// src/components/theme/internal.ts (a re-export).
//
// Run: npm run check:no-ant
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'src')
const SKIP_DIRS = new Set(['_dumi', 'shims', 'node_modules'])
const SKIP_FILES = new Set(['src/components/theme/internal.ts'])

const ANT = new RegExp([
  String.raw`\bantd\b`, // the package, in prose or code
  String.raw`@ant-design\b`, String.raw`\bant-design\b`,
  String.raw`\bAnt\s+(?:Design|Group|Financial)\b`, String.raw`\bAnt\b`, String.raw`\bAntV\b`, String.raw`\bAlipay\b`,
  String.raw`\bant\.design\b`, String.raw`\bantgroup\b`,
  String.raw`(?<![\w$@/-])\.?ant-(?=[a-z])`, // class prefix: ant-btn, .ant-table
  String.raw`\banticon\b`, String.raw`--ant-`,
  '`ant`', // the prefix as a value
].join('|'), 'g')

function stripComments(code) {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' ')) // keep line numbers
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/\s\/\/\s.*$/gm, '')
}

const hits = []
let files = 0
function scan(file, text) {
  files++
  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(ANT)) {
      hits.push(`${path.relative(ROOT, file)}:${i + 1}: ${m[0]}   … ${line.slice(Math.max(0, m.index - 50), m.index + 50).trim()}`)
    }
  })
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(p)
      continue
    }
    const rel = path.relative(ROOT, p).split(path.sep).join('/')
    if (SKIP_FILES.has(rel)) continue
    const text = () => fs.readFileSync(p, 'utf8')
    if (/\.mdx$/.test(p)) scan(p, text())
    else if (/\/demo\//.test(rel) && /\.(tsx|ts|jsx)$/.test(p)) scan(p, text())
    else if (/\.(tsx|ts)$/.test(p)) scan(p, stripComments(text()))
  }
}

walk(SRC)
if (hits.length) {
  console.error(`Ant names shown on the docs site (${hits.length}, ${files} files scanned):`)
  console.error(hits.join('\n'))
  console.error('\nRename them (FABi names, @fabi/ui paths, fabi- prefixes) or reword; fix the generator too when the file is generated (scripts/fabi-names.mjs, scripts/brand-edits.mjs).')
  process.exit(1)
}
console.log(`No Ant names in what the docs site shows (${files} files).`)
