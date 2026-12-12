// FABi CMS Design System is FABi's own (user 2026-12-12: "tôi muốn nó là bộ design system của riêng tôi"):
// the names of the upstream component library, its company and its docs tool appear nowhere in this
// repository: not on the docs site, not in the package, not in comments, READMEs or scripts.
//
// Two places may still name it, because they must:
// - NOTICE.md and packages/fabi-ui/NOTICE.md: the MIT licence asks for the copyright notice in every copy;
// - a package name in quotes inside code or JSON ('…' or "…", nothing else in the string): imports,
//   dependency lists and build settings have to name the packages the components are built on.
// Also skipped: the lockfiles (package names only) and packages/fabi-ui/scripts/left-out-icons.json, the
// upstream brand logos the package leaves out of @fabi/ui/icons (it has to name them to leave them out).
//
// Run: npm run check:names (CI runs it on every pull request and before each deploy)
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SELF = 'scripts/check-names.mjs'
const SKIP = new Set(['NOTICE.md', 'packages/fabi-ui/NOTICE.md', 'packages/fabi-ui/scripts/left-out-icons.json', 'package-lock.json', 'packages/fabi-ui/package-lock.json', SELF])
const BINARY = /\.(png|jpe?g|gif|webp|ico|woff2?|ttf|otf|eot|zip|tgz|pdf)$/i

// Written as fragments so this file does not trip the check it defines.
const A = 'an' + 't'
const NAMES = new RegExp([
  `\\b${A}d\\b`, `\\b${A}d[A-Z]\\w*`, `\\b${A[0].toUpperCase()}${A.slice(1)}d\\w*`, // the package, AntdIcons…
  `@${A}-design\\b`, `\\b${A}-design\\b`, `\\b${A}\\.design\\b`,
  `\\b${A[0].toUpperCase()}${A.slice(1)}(?:V|Design\\w*|Cloud\\w*|Group|Financial|Fin)?\\b`, // the company and its brands
  `\\b${A}fin\\b`, `\\b${A}group\\b`, `\\bAli${'pay'}\\w*`, `\\bali${'pay'}\\w*`,
  `\\b${A.toUpperCase()}_\\w+`, `\\b${A}[A-Z]\\w*`, // identifiers: ANT_ICONS, antIconsByName
  `(?<![\\w$@/.-])\\.?${A}-(?=[a-z])`, // class prefix: ant-btn, .ant-table
  `\\b${A}icon\\b`, `--${A}-`, '`' + A + '`',
  `\\bdu${'mi'}\\b`, // the upstream docs tool
].join('|'), 'g')

// A quoted package name or path inside it, e.g. 'antd', "@ant-design/icons", 'antd/es/form/context.js'.
const PACKAGE = new RegExp(`^(?:${A}d|@${A}-design/[\\w.-]+|${A}d-[\\w-]+)(?:/[\\w./@-]*)?$`)
const QUOTED = /(['"])((?:(?!\1)[^\\\n]|\\.)*)\1/g

function allowedPackageNames(line) {
  // blank out quoted strings that are package names, so the names inside them do not count
  return line.replace(QUOTED, (all, q, body) => (PACKAGE.test(body) ? q + ' '.repeat(body.length) + q : all))
}

const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' })
  .split('\n')
  .filter((f) => f && !SKIP.has(f) && !BINARY.test(f) && fs.existsSync(path.join(ROOT, f)))

const hits = []
for (const file of files) {
  const text = fs.readFileSync(path.join(ROOT, file), 'utf8')
  if (!NAMES.test(text)) continue
  NAMES.lastIndex = 0
  const code = /\.(m?[jt]sx?|json|css|less|html|ya?ml)$/.test(file)
  text.split('\n').forEach((raw, i) => {
    const line = code ? allowedPackageNames(raw) : raw
    for (const m of line.matchAll(NAMES)) hits.push(`${file}:${i + 1}: ${m[0]}  … ${raw.trim().slice(0, 140)}`)
  })
}

if (hits.length) {
  console.error(`check:names: ${hits.length} upstream name(s) found:\n` + hits.join('\n'))
  process.exit(1)
}
console.log(`check:names: OK, ${files.length} files scanned`)
