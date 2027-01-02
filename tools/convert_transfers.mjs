// Turns Transfer files uploaded to standard_tracks/ into library track files, exactly as Fast Track's Share button
// would have saved them. People often upload the file from "Transfer" (which moves a track, with its progress, to the
// claude.ai version) instead of the one from "Share"; this keeps their track and drops what isn't shared.
//
// For each standard_tracks/*.json with app "fast-track" and one track in it:
//   - the sections, plan and options are kept unchanged; progress, notes, course files and sharing records are dropped;
//   - the course number comes from the title ("MATH CS 108A: Advanced Linear Algebra I" -> "MATH CS 108A"), the
//     school is SCHOOL below (a Transfer file doesn't say), and the file is saved as <school>-<course>.json;
//   - the uploaded file is then deleted.
// It stops with an error, changing nothing for that file, if the file holds several tracks (a Back Up file) or course
// files, if the title has no course number, or if a track with the same id is already in the library.
// Plain Node (20 or later), no packages. Run from the repository root: node tools/convert_transfers.mjs
import { readFileSync, readdirSync, writeFileSync, existsSync, unlinkSync } from 'node:fs';

const DIR = 'standard_tracks';
const SCHOOL = 'UCSB';   // every track in this library so far is from UCSB
const made = new Date().toISOString().slice(0, 10);

const done = [], problems = [];
for (const name of readdirSync(DIR).filter(f => f.endsWith('.json') && f !== 'catalog.json')) {
  let d;
  try { d = JSON.parse(readFileSync(`${DIR}/${name}`, 'utf8')); } catch { continue; }   // validate.mjs reports broken files
  if (!d || d.app !== 'fast-track') continue;
  const fail = why => problems.push(`${name}: ${why}`);
  if (!Array.isArray(d.courses) || d.courses.length !== 1) { fail('holds several tracks (a Back Up file?); share each track with Fast Track\'s Share button'); continue; }
  const c = d.courses[0];
  if ((d.files && Object.keys(d.files).length) || (Array.isArray(c.files) && c.files.length)) { fail('carries course files, which are never shared; share the track with Fast Track\'s Share button'); continue; }
  if (!c.plan || !Array.isArray(c.plan.sections) || !c.secs) { fail('has no plan or sections'); continue; }
  const course = ((String(c.title || '').match(/^((?:[A-Za-z]+ )+\d+[A-Za-z]*)\b/) || [])[1] || '').toUpperCase();
  if (!course) { fail(`the title "${c.title}" doesn't start with a course number such as "MATH 104A"`); continue; }
  const id = [SCHOOL, course].join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  if (existsSync(`${DIR}/${id}.json`)) { fail(`${id}.json is already in the library; the owner decides which one to keep`); continue; }
  const { prog, notes, std, files, share, ...rest } = JSON.parse(JSON.stringify(c));
  const sections = c.plan.sections.length, written = c.plan.sections.filter(s => c.secs[s.id]).length;
  const meta = { id, title: c.title, school: SCHOOL, course, term: '', instructor: '', covers: c.subject || '', note: '',
    sections, written, made, version: 1, file: id + '.json' };
  const out = { app: 'fast-track-standard', v: 2, meta, course: { ...rest, files: [], notes: [] } };
  if (JSON.stringify(out.course.secs) !== JSON.stringify(c.secs) || JSON.stringify(out.course.plan) !== JSON.stringify(c.plan)) { fail('its sections would change'); continue; }
  writeFileSync(`${DIR}/${id}.json`, JSON.stringify(out));
  unlinkSync(`${DIR}/${name}`);
  done.push(`${name} -> ${id}.json (${c.title}; ${written} of ${sections} sections written)`);
}
console.log(done.length ? 'Converted:\n' + done.map(x => '- ' + x).join('\n') : 'No Transfer files to convert.');
if (problems.length) { console.log('Not converted:\n' + problems.map(p => '- ' + p).join('\n')); process.exit(1); }
