// Rebuilds standard_tracks/catalog.json, the list Fast Track reads, from the meta of every track file.
// Plain Node (20 or later), no packages.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const DIR = 'standard_tracks';
const keys = ['id', 'title', 'school', 'course', 'term', 'instructor', 'covers', 'note', 'sections', 'written', 'made', 'version'];
const list = [];
for (const f of readdirSync(DIR).filter(f => f.endsWith('.json') && f !== 'catalog.json')) {
  try {
    const d = JSON.parse(readFileSync(`${DIR}/${f}`, 'utf8')), m = d.meta || {};
    if (d.app !== 'fast-track-standard' || m.id !== f.replace(/\.json$/, '')) { console.warn(`skipped ${f}: not a sound track file`); continue; }
    const e = {}; for (const k of keys) if (m[k] !== undefined && m[k] !== '') e[k] = m[k];
    e.file = f;
    list.push(e);
  } catch (err) { console.warn(`skipped ${f}: ${err.message}`); }
}
const key = e => [e.school, e.course, e.term, e.title].map(x => String(x || '').toLowerCase()).join('\u0000');
list.sort((a, b) => key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0);
writeFileSync(`${DIR}/catalog.json`, JSON.stringify(list, null, 1) + '\n');
console.log(`catalog.json: ${list.length} track${list.length === 1 ? '' : 's'}`);
