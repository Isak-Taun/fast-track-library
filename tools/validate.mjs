// Checks shared tracks. In a pull request (BASE_SHA set): every file it adds, changes or deletes must be a track file,
// standard_tracks/<id>.json, and every such file must be a sound Fast Track standard track. With --all: every track file.
// Plain Node (20 or later), no packages. Exit code 1 with a list of problems if anything is wrong.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const DIR = 'standard_tracks', MAX = 4 * 1024 * 1024;
const NAME = /^standard_tracks\/([a-z0-9][a-z0-9-]{0,59})\.json$/;
// Fast Track shows a track as data and cleans its figures, but nothing that looks like code belongs in one at all.
const UNSAFE = /<\s*(script|iframe|object|embed|link|meta|style|form)\b|javascript:|data:text\/html|\son[a-z]+\s*=\s*["']/i;

const problems = [];
let files;
if (process.argv.includes('--all')) {
  files = existsSync(DIR) ? readdirSync(DIR).filter(f => f.endsWith('.json') && f !== 'catalog.json').map(f => `${DIR}/${f}`) : [];
} else {
  const base = process.env.BASE_SHA;
  if (!base) { console.error('BASE_SHA is not set (or run with --all).'); process.exit(2); }
  const out = execFileSync('git', ['diff', '--name-status', base, 'HEAD'], { encoding: 'utf8' }).trim();
  files = [];
  for (const line of out ? out.split('\n') : []) {
    const [status, ...paths] = line.split('\t'), path = paths[paths.length - 1];
    if (paths.some(p => !NAME.test(p))) { problems.push(`${paths.join(' → ')}: a shared track may only add or change standard_tracks/<id>.json (catalog.json is rebuilt by the library itself).`); continue; }
    if (status.startsWith('D')) { problems.push(`${path}: deletes a track. Only the library's owner removes tracks.`); continue; }
    files.push(path);
  }
}

for (const f of files) {
  const m = NAME.exec(f), id = m && m[1];
  if (!m) { problems.push(`${f}: track files are named <id>.json, in lowercase letters, digits and hyphens.`); continue; }
  const size = statSync(f).size;
  if (size > MAX) { problems.push(`${f}: ${(size / 1048576).toFixed(1)} MB, more than the 4 MB a track may have.`); continue; }
  const text = readFileSync(f, 'utf8');
  let d;
  try { d = JSON.parse(text); } catch (e) { problems.push(`${f}: not valid JSON (${e.message}).`); continue; }
  const bad = [];
  const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
  if (!isObj(d) || d.app !== 'fast-track-standard') bad.push('it is not a Fast Track standard track (app must be "fast-track-standard"; save it with Share in Fast Track)');
  else {
    const meta = d.meta, c = d.course;
    if (!isObj(meta)) bad.push('meta is missing');
    else {
      if (meta.id !== id) bad.push(`meta.id is "${meta.id}" but the file is ${id}.json`);
      if (typeof meta.title !== 'string' || !meta.title.trim() || meta.title.length > 200) bad.push('meta.title must be a short title');
      if (typeof meta.course !== 'string' || !meta.course.trim()) bad.push('meta.course must name the course, e.g. "MATH 104A"');
    }
    if (!isObj(c) || !isObj(c.plan) || !Array.isArray(c.plan.sections)) bad.push('course.plan.sections is missing');
    else {
      const secs = c.plan.sections;
      if (!secs.length || secs.length > 80) bad.push(`it has ${secs.length} sections (1 to 80 allowed)`);
      if (secs.some(s => !isObj(s) || typeof s.id !== 'string' || typeof s.title !== 'string')) bad.push('every section needs an id and a title');
      if (!isObj(c.secs)) bad.push('course.secs is missing');
      else {
        const written = secs.filter(s => isObj(s) && isObj(c.secs[s.id]));
        if (!written.length) bad.push('no section is written');
        if (written.some(s => !Array.isArray(c.secs[s.id].steps) || !c.secs[s.id].steps.length)) bad.push('a written section has no steps');
      }
      if (c.prog && Object.keys(c.prog).length) bad.push('it carries someone’s progress (course.prog); share it again with Fast Track’s Share button');
    }
    const u = UNSAFE.exec(text);
    if (u) bad.push(`it contains "${u[0].trim()}", which looks like code: tracks hold text, maths and plain figures only`);
  }
  for (const b of bad) problems.push(`${f}: ${b}.`);
}

if (problems.length) { console.log('Problems found:\n' + problems.map(p => '- ' + p).join('\n')); process.exit(1); }
console.log(`${files.length} track file${files.length === 1 ? '' : 's'} checked: all fine.`);
