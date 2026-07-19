#!/usr/bin/env node
/**
 * Copy production build to the portfolio demo folder.
 * Run from sites/portfolio/apps/atlas-ops: npm run ship:portfolio
 */
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(root, '..')
const dist = path.join(projectRoot, 'dist')
/** Served demo lives next to other mini-sites under portfolio/projects/ */
const dest = path.resolve(projectRoot, '../../projects/atlas-ops')

if (!existsSync(dist)) {
  console.error('Missing dist/. Run `npm run build` first.')
  process.exit(1)
}

rmSync(dest, { recursive: true, force: true })
mkdirSync(dest, { recursive: true })
cpSync(dist, dest, { recursive: true })

console.log(`Shipped → ${dest}`)
console.log(
  'Open http://127.0.0.1:8888/sites/portfolio/projects/atlas-ops/ (MAMP on :8888)',
)
