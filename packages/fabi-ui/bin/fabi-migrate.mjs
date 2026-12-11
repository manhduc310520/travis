#!/usr/bin/env node
// fabi-migrate: moves an app's code from antd and the other Ant packages to @fabi/ui.
//
//   npx fabi-migrate [folder or file …] [--write]
//
// Without --write it only lists what would change. Default folder: src.
// Changes:
//   - JS / TS: import / export / require / import() paths (antd → @fabi/ui, @ant-design/icons → @fabi/ui/icons, …);
//     .ant-* / .anticon selectors and --ant-* variables inside strings (CSS-in-JS, querySelector).
//   - CSS / Less / Sass: .ant-* → .fabi-*, .anticon → .fabi-icon, --ant-* → --fabi-*.
// Only reported, to fix by hand: paths @fabi/ui does not have (antd/dist/reset.css, deep icon paths, antd/es paths
// missing from ES_PATHS) and ant- class names inside strings (className="ant-btn").
// ant-wave-target keeps its name: antd sets it as a fixed hook, it is not renamed by the fabi prefix.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const DIST = fileURLToPath(new URL('../dist/', import.meta.url))

/** Packages that move as a whole (the import map in the package README). */
const PACKAGES = {
  antd: '@fabi/ui',
  '@ant-design/icons': '@fabi/ui/icons',
  '@ant-design/colors': '@fabi/ui/colors',
  '@ant-design/cssinjs': '@fabi/ui/cssinjs',
  '@ant-design/plots': '@fabi/ui/charts',
  'antd-style': '@fabi/ui/style',
  '@ant-design/happy-work-theme': '@fabi/ui/happy-work-theme',
  'antd-img-crop': '@fabi/ui/img-crop',
  '@ant-design/static-style-extract': '@fabi/ui/static-style-extract',
}
const ANT_PACKAGE = /^(antd|antd-style|antd-img-crop)(\/|$)|^@ant-design\//

const JS_EXT = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.mts', '.cts'])
const CSS_EXT = new Set(['.css', '.less', '.scss', '.sass'])
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'coverage', 'storybook-static', '.next', '.turbo'])

/** New path for an import, { warn } when @fabi/ui has none, or null when it is not an Ant import. */
function mapSpecifier(spec) {
  if (PACKAGES[spec]) return { to: PACKAGES[spec] }
  const locale = spec.match(/^antd\/(?:es\/|lib\/)?locale\/([\w-]+?)(?:\.js)?$/)
  if (locale) {
    return existsSync(join(DIST, 'locale', `${locale[1]}.js`))
      ? { to: `@fabi/ui/locale/${locale[1]}` }
      : { warn: `@fabi/ui has no locale ${locale[1]}` }
  }
  const internal = spec.match(/^antd\/(?:es|lib)\/(.+?)(?:\/index)?(?:\.js)?$/)
  if (internal) {
    return existsSync(join(DIST, 'es', `${internal[1]}.js`))
      ? { to: `@fabi/ui/es/${internal[1]}` }
      : { warn: `@fabi/ui has no es/${internal[1]}: add it to ES_PATHS in packages/fabi-ui/scripts/gen-stubs.mjs` }
  }
  const root = Object.keys(PACKAGES).find((name) => spec.startsWith(`${name}/`))
  if (root && root !== 'antd') return { warn: `no @fabi/ui path for '${spec}': import it by name from '${PACKAGES[root]}'` }
  if (root) return { warn: `no @fabi/ui path for '${spec}'` }
  if (ANT_PACKAGE.test(spec)) return { warn: `'${spec}' is not part of @fabi/ui (it may bring a second antd copy)` }
  return null
}

// the path string after from / import / require( / import(
const SPECIFIER = /(\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*|\bimport\s+)(['"])([^'"\n]+)\2/g
// class names and variables; ant-wave-target stays
const renameCss = (text) =>
  text
    .replace(/\.ant-(?!wave-target\b)/g, '.fabi-')
    .replace(/\.anticon(?![\w])/g, '.fabi-icon')
    .replace(/--ant-/g, '--fabi-')
// what is left for a person: ant- class names not written as selectors (className="ant-btn", [class^="ant-"])
const LEFT_CLASS = /(?<![\w@./-])(ant-(?!wave-target\b)[\w-]*|anticon(?:-[\w-]+)?\b)/

function migrate(text, isJs) {
  const warnings = []
  let out = text
  if (isJs) {
    out = out.replace(SPECIFIER, (all, lead, quote, spec, offset) => {
      const m = mapSpecifier(spec)
      if (!m) return all
      if (m.warn) {
        warnings.push({ index: offset, message: m.warn })
        return all
      }
      return `${lead}${quote}${m.to}${quote}`
    })
  }
  out = renameCss(out)
  return { out, warnings }
}

function* files(path) {
  const st = statSync(path)
  if (st.isFile()) {
    yield path
    return
  }
  for (const name of readdirSync(path)) {
    if (SKIP_DIRS.has(name)) continue
    const child = join(path, name)
    if (statSync(child).isDirectory()) yield* files(child)
    else if (JS_EXT.has(extname(name)) || CSS_EXT.has(extname(name))) yield child
  }
}

const args = process.argv.slice(2)
if (args.includes('--help') || args.includes('-h')) {
  console.log('Usage: npx fabi-migrate [folder or file …] [--write]\nWithout --write, only lists what would change. Default folder: src.')
  process.exit(0)
}
const write = args.includes('--write')
const roots = args.filter((a) => !a.startsWith('--'))
if (!roots.length) roots.push('src')
for (const root of roots) {
  if (!existsSync(root)) {
    console.error(`fabi-migrate: ${root} not found`)
    process.exit(1)
  }
}
if (!existsSync(DIST)) {
  console.error('fabi-migrate: @fabi/ui has no dist folder. In the design system repo, run npm run build in packages/fabi-ui first.')
  process.exit(1)
}

let changed = 0
let lines = 0
const notes = []
for (const root of roots) {
  for (const file of files(root)) {
    const ext = extname(file)
    const isJs = JS_EXT.has(ext)
    if (!isJs && !CSS_EXT.has(ext)) continue
    const text = readFileSync(file, 'utf8')
    const { out, warnings } = migrate(text, isJs)
    const name = relative(process.cwd(), file) || file
    const before = text.split('\n')
    const after = out.split('\n')
    for (const w of warnings) notes.push(`${name}:${text.slice(0, w.index).split('\n').length}  ${w.message}`)
    after.forEach((line, i) => {
      if (LEFT_CLASS.test(line)) notes.push(`${name}:${i + 1}  ant- class name left: rename by hand (fabi-…)  | ${line.trim().slice(0, 100)}`)
    })
    if (out === text) continue
    changed++
    console.log(name)
    before.forEach((line, i) => {
      if (line === after[i]) return
      lines++
      console.log(`  ${i + 1}: - ${line.trim()}\n  ${' '.repeat(String(i + 1).length)}  + ${after[i].trim()}`)
    })
    if (write) writeFileSync(file, out)
  }
}

if (notes.length) console.log(`\nTo check by hand (${notes.length}):\n${notes.map((n) => `  ${n}`).join('\n')}`)
console.log(
  `\n${changed} file(s), ${lines} line(s) ${write ? 'changed' : 'would change'}.` +
    (write || !changed ? '' : ' Run again with --write to apply.'),
)
