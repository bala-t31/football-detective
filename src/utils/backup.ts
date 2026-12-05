/**
 * Back up and restore: everything the game saves on this device, as a file or a code the player
 * keeps themselves. Nothing is uploaded anywhere.
 */
import { APP_VERSION } from './external';
import { isNative } from './native';

const PREFIX = 'football-detective:';
/** Re-downloadable or device-specific, so never backed up or overwritten. */
const SKIP = new Set(['content.v1', 'remote.base', '__probe']);
const CODE_V1 = 'FD1.'; // deflate-compressed
const CODE_V0 = 'FD0.'; // plain (devices without CompressionStream)

export interface Backup {
  app: 'football-detective';
  v: 1;
  appVersion: string;
  exportedAt: number;
  data: Record<string, string>;
}

export interface BackupSummary {
  exportedAt: number;
  xp: number;
  cases: number;
  bestStreak: number;
  trophies: number;
}

export function collectBackup(): Backup {
  const data: Record<string, string> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(PREFIX)) continue;
      const key = k.slice(PREFIX.length);
      if (SKIP.has(key)) continue;
      const v = localStorage.getItem(k);
      if (v !== null) data[key] = v;
    }
  } catch {
    /* storage unavailable: an empty backup is refused below */
  }
  return { app: 'football-detective', v: 1, appVersion: APP_VERSION, exportedAt: Date.now(), data };
}

// ─── Encoding ─────────────────────────────────────────────────────

function toBase64Url(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(s: string): Uint8Array {
  const clean = s.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(clean + '==='.slice((clean.length + 3) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Blob([bytes]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

const canCompress = () => typeof CompressionStream !== 'undefined' && typeof DecompressionStream !== 'undefined';

export async function backupToCode(b: Backup): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify(b));
  if (canCompress()) {
    try {
      return CODE_V1 + toBase64Url(await pipe(bytes, new CompressionStream('deflate-raw')));
    } catch {
      /* fall through to plain */
    }
  }
  return CODE_V0 + toBase64Url(bytes);
}

export function backupToFileText(b: Backup): string {
  return JSON.stringify(b, null, 1);
}

// ─── Reading ──────────────────────────────────────────────────────

export type ReadResult = { ok: true; backup: Backup; summary: BackupSummary } | { ok: false; message: string };

function validate(raw: unknown): ReadResult {
  const b = raw as Partial<Backup> | null;
  if (!b || b.app !== 'football-detective' || typeof b.data !== 'object' || !b.data) {
    return { ok: false, message: 'This isn’t a Football Detective backup.' };
  }
  const data: Record<string, string> = {};
  for (const [k, v] of Object.entries(b.data)) if (typeof v === 'string' && !SKIP.has(k)) data[k] = v;
  let profile: { xp?: unknown; history?: unknown; daily?: { bestStreak?: unknown }; achievements?: unknown } | null = null;
  try {
    profile = data['profile.v1'] ? JSON.parse(data['profile.v1']) : null;
  } catch {
    profile = null;
  }
  if (!profile || typeof profile.xp !== 'number') return { ok: false, message: 'The backup is damaged: no progress found in it.' };
  const backup: Backup = { app: 'football-detective', v: 1, appVersion: String(b.appVersion ?? ''), exportedAt: Number(b.exportedAt) || 0, data };
  return {
    ok: true,
    backup,
    summary: {
      exportedAt: backup.exportedAt,
      xp: profile.xp,
      cases: Array.isArray(profile.history) ? profile.history.length : 0,
      bestStreak: typeof profile.daily?.bestStreak === 'number' ? profile.daily.bestStreak : 0,
      trophies: profile.achievements && typeof profile.achievements === 'object' ? Object.keys(profile.achievements).length : 0,
    },
  };
}

/** Reads a backup file's text or a pasted code. */
export async function readBackup(text: string): Promise<ReadResult> {
  const t = text.trim();
  if (!t) return { ok: false, message: 'Paste a backup code or choose a backup file.' };
  try {
    if (t.startsWith('{')) return validate(JSON.parse(t));
    if (t.startsWith(CODE_V1)) {
      if (!canCompress()) return { ok: false, message: 'This device can’t open compressed codes. Use the backup file instead.' };
      const bytes = await pipe(fromBase64Url(t.slice(CODE_V1.length)), new DecompressionStream('deflate-raw'));
      return validate(JSON.parse(new TextDecoder().decode(bytes)));
    }
    if (t.startsWith(CODE_V0)) return validate(JSON.parse(new TextDecoder().decode(fromBase64Url(t.slice(CODE_V0.length)))));
  } catch {
    return { ok: false, message: 'The code is incomplete or damaged. Copy the whole code and try again.' };
  }
  return { ok: false, message: 'Backup codes start with “FD1.”. Check you copied the whole code.' };
}

/** Replaces this device's progress with the backup. The app reloads afterwards. */
export function applyBackup(b: Backup): boolean {
  try {
    const remove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(PREFIX) && !SKIP.has(k.slice(PREFIX.length))) remove.push(k);
    }
    remove.forEach((k) => localStorage.removeItem(k));
    for (const [k, v] of Object.entries(b.data)) localStorage.setItem(PREFIX + k, v);
    return true;
  } catch {
    return false;
  }
}

// ─── Saving the file ──────────────────────────────────────────────

export function backupFileName(at = Date.now()): string {
  const d = new Date(at);
  const p = (n: number) => String(n).padStart(2, '0');
  return `football-detective-backup-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.json`;
}

/** Android: share sheet (save to Files, Drive, WhatsApp…). Web: download. */
export async function saveBackupFile(b: Backup): Promise<'shared' | 'downloaded' | 'cancelled' | 'failed'> {
  const text = backupToFileText(b);
  const name = backupFileName(b.exportedAt);
  if (isNative()) {
    try {
      const [{ Filesystem, Directory, Encoding }, { Share }] = await Promise.all([import('@capacitor/filesystem'), import('@capacitor/share')]);
      const written = await Filesystem.writeFile({ path: name, data: text, directory: Directory.Cache, encoding: Encoding.UTF8 });
      await Share.share({ title: 'Football Detective backup', files: [written.uri], dialogTitle: 'Save your backup' });
      return 'shared';
    } catch (err) {
      const msg = err instanceof Error ? err.message.toLowerCase() : '';
      return msg.includes('cancel') ? 'cancelled' : 'failed';
    }
  }
  try {
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    return 'downloaded';
  } catch {
    return 'failed';
  }
}
