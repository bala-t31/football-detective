/** Checks for 1.7: back up and restore, tutorial first case, online line-ups and fees. */
const mem = new Map<string, string>();
(globalThis as { localStorage?: unknown }).localStorage = {
  getItem: (k: string) => mem.get(k) ?? null,
  setItem: (k: string, v: string) => void mem.set(k, String(v)),
  removeItem: (k: string) => void mem.delete(k),
  key: (i: number) => [...mem.keys()][i] ?? null,
  clear: () => mem.clear(),
  get length() {
    return mem.size;
  },
};

const { applyBackup, backupToCode, backupToFileText, collectBackup, readBackup } = await import('../src/utils/backup');
const { sanitizeContent } = await import('../src/data/remote');
const { EASY_FIRST_CASE } = await import('../src/components/Tutorial');
const { getPlayer } = await import('../src/data');

let failures = 0;
let passes = 0;
function check(name: string, cond: boolean, detail = '') {
  if (cond) passes++;
  else {
    failures++;
    console.error(`✗ ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

// ── Back up and restore
const P = 'football-detective:';
const profile = { version: 1, xp: 8730, history: [{ id: 'a' }, { id: 'b' }], daily: { bestStreak: 9 }, achievements: { x: 1, y: 2 } };
mem.set(`${P}profile.v1`, JSON.stringify(profile));
mem.set(`${P}xi.best`, JSON.stringify({ 'spain-2010': 9 }));
mem.set(`${P}content.v1`, JSON.stringify({ rev: 2 }));
mem.set(`${P}remote.base`, JSON.stringify('http://x'));
mem.set('another-app:thing', '1');

const b = collectBackup();
check('backup includes progress', 'profile.v1' in b.data && 'xi.best' in b.data);
check('backup skips downloaded content and settings for testing', !('content.v1' in b.data) && !('remote.base' in b.data));
check('backup skips other apps', !Object.keys(b.data).some((k) => k.includes('another')));

const code = await backupToCode(b);
check('code has a version prefix', code.startsWith('FD1.') || code.startsWith('FD0.'), code.slice(0, 6));
const fromCode = await readBackup(code);
check('code round trip', fromCode.ok && fromCode.summary.xp === 8730 && fromCode.summary.cases === 2 && fromCode.summary.bestStreak === 9 && fromCode.summary.trophies === 2);
const fromFile = await readBackup(backupToFileText(b));
check('file round trip', fromFile.ok && fromFile.summary.xp === 8730);
const spaced = await readBackup(`  ${code.slice(0, 20)}\n${code.slice(20)}  `);
check('code survives line breaks from chat apps', spaced.ok);
check('cut-off code rejected', !(await readBackup(code.slice(0, code.length - 12))).ok);
check('random text rejected', !(await readBackup('hello')).ok);
check('other JSON rejected', !(await readBackup('{"app":"other","data":{}}')).ok);
check('backup without progress rejected', !(await readBackup(JSON.stringify({ app: 'football-detective', v: 1, data: { 'xi.best': '{}' } }))).ok);

// Restore onto a device with different progress
mem.set(`${P}profile.v1`, JSON.stringify({ ...profile, xp: 5 }));
mem.set(`${P}round.active.daily`, '{"stale":true}');
if (fromCode.ok) check('restore applies', applyBackup(fromCode.backup));
check('restored XP', JSON.parse(mem.get(`${P}profile.v1`) ?? '{}').xp === 8730);
check('stale keys removed', !mem.has(`${P}round.active.daily`));
check('downloaded content kept', mem.has(`${P}content.v1`));
check('other apps untouched', mem.get('another-app:thing') === '1');

// ── Tutorial
check('easy first-case players exist', EASY_FIRST_CASE.every((id) => getPlayer(id)?.difficulty === 'easy'), EASY_FIRST_CASE.filter((id) => getPlayer(id)?.difficulty !== 'easy').join());

// ── Online line-ups and fees validation
const goodXi = {
  id: 'x', team: 'T', match: 'M', year: 2000, formation: '4-4-2', starId: 'lionel-messi',
  rows: [[{ name: 'A', accept: ['A'] }], Array.from({ length: 4 }, (_, i) => ({ name: `D${i}`, accept: [`D${i}`] })), Array.from({ length: 4 }, (_, i) => ({ name: `M${i}`, accept: [`M${i}`] })), Array.from({ length: 2 }, (_, i) => ({ name: `F${i}`, accept: [`F${i}`] }))],
};
const ten = { ...goodXi, id: 'y', rows: [...goodXi.rows.slice(0, 3), [goodXi.rows[3][0]]] };
const c = sanitizeContent({ rev: 1, lineups: [goodXi, ten, { id: 'z' }], transfers: [{ playerId: 'neymar', from: 'a', to: 'b', year: 2017, fee: 1, cur: '€' }, { playerId: 'n', fee: -1 }] });
check('valid line-up kept, 10-man and broken ones dropped', c?.lineups?.length === 1 && c.lineups[0].id === 'x');
check('valid transfer kept, broken one dropped', c?.transfers?.length === 1);

console.log(`\n${passes} passed, ${failures} failed · v1.7 checks`);
if (failures) throw new Error(`${failures} checks failed`);
