import { useRef, useState } from 'react';
import { ClipboardCopy, FileDown, FileUp, ShieldCheck } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { copyText } from '@/game/share';
import { applyBackup, backupToCode, collectBackup, readBackup, saveBackupFile, type Backup, type BackupSummary } from '@/utils/backup';

function formatDate(at: number): string {
  if (!at) return 'an unknown date';
  return new Date(at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Back up: save a file (share sheet / download) or copy a code. */
export function BackupModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const toast = useToast();
  const [busy, setBusy] = useState<'file' | 'code' | null>(null);

  const saveFile = async () => {
    setBusy('file');
    const res = await saveBackupFile(collectBackup());
    setBusy(null);
    if (res === 'downloaded') toast('Backup file downloaded', 'success');
    else if (res === 'failed') toast('Couldn’t save the file. Try copying the code instead', 'error');
  };
  const copyCode = async () => {
    setBusy('code');
    const code = await backupToCode(collectBackup());
    const res = await copyText(code);
    setBusy(null);
    toast(res === 'failed' ? 'Couldn’t copy the code' : 'Backup code copied. Paste it somewhere safe', res === 'failed' ? 'error' : 'success');
  };

  return (
    <Modal open={open} onClose={onClose} title="Back up progress">
      <p className="text-[14.5px] leading-relaxed text-ink-muted">
        Saves your XP, streak, trophies and case history. Keep it somewhere safe, like Google Drive or a chat with yourself, then restore it on a new phone or after reinstalling.
      </p>
      <div className="mt-5 grid gap-2.5">
        <Button variant="primary" size="lg" icon={<FileDown size={18} />} onClick={saveFile} disabled={busy !== null}>
          {busy === 'file' ? 'Preparing…' : 'Save backup file'}
        </Button>
        <Button size="lg" icon={<ClipboardCopy size={18} />} onClick={copyCode} disabled={busy !== null}>
          {busy === 'code' ? 'Preparing…' : 'Copy backup code'}
        </Button>
      </div>
      <p className="mt-4 flex items-start gap-2 text-[12.5px] leading-snug text-ink-faint">
        <ShieldCheck size={15} className="mt-px shrink-0" />
        Your backup stays with you. Nothing is uploaded.
      </p>
    </Modal>
  );
}

/** Restore: choose a file or paste a code, check what's in it, then replace this device's progress. */
export function RestoreModal({ open, onClose, currentXp }: { open: boolean; onClose: () => void; currentXp: number }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [found, setFound] = useState<{ backup: Backup; summary: BackupSummary } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const close = () => {
    setCode('');
    setError(null);
    setFound(null);
    onClose();
  };
  const check = async (text: string) => {
    const res = await readBackup(text);
    if (res.ok) {
      setError(null);
      setFound({ backup: res.backup, summary: res.summary });
    } else {
      setFound(null);
      setError(res.message);
    }
  };
  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (f.size > 5_000_000) {
      setError('That file is too big to be a backup.');
      return;
    }
    await check(await f.text());
  };
  const restore = () => {
    if (!found) return;
    if (!applyBackup(found.backup)) {
      setError('This device isn’t letting the game save, so the backup couldn’t be restored.');
      return;
    }
    window.location.hash = '#/';
    window.location.reload();
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title={found ? 'Restore this backup?' : 'Restore progress'}
      footer={
        found ? (
          <div className="grid gap-2.5">
            <Button variant="primary" size="lg" onClick={restore}>
              Restore and replace
            </Button>
            <Button variant="ghost" onClick={() => setFound(null)}>
              Back
            </Button>
          </div>
        ) : undefined
      }
    >
      {found ? (
        <div>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              [found.summary.xp.toLocaleString(), 'XP'],
              [String(found.summary.cases), 'cases played'],
              [String(found.summary.bestStreak), 'best streak'],
              [String(found.summary.trophies), 'trophies'],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl border border-white/[0.08] bg-white/[0.05] px-3.5 py-3">
                <div className="font-display text-[22px] font-bold tabular-nums text-ink">{v}</div>
                <div className="text-[12.5px] text-ink-muted">{l}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[14px] leading-relaxed text-ink-muted">
            Backed up on {formatDate(found.summary.exportedAt)}. This replaces the progress on this phone
            {currentXp > 0 ? ` (${currentXp.toLocaleString()} XP)` : ''}.
          </p>
        </div>
      ) : (
        <div>
          <input ref={fileRef} type="file" accept=".json,application/json,text/plain" className="hidden" onChange={onFile} />
          <Button size="lg" className="w-full" icon={<FileUp size={18} />} onClick={() => fileRef.current?.click()}>
            Choose backup file
          </Button>
          <p className="my-4 text-center text-[13px] text-ink-faint">or paste a backup code</p>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="FD1.…"
            rows={3}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            className="w-full resize-none rounded-[20px] border border-white/[0.1] bg-black/25 px-4 py-3 font-mono text-[13px] text-ink outline-none placeholder:text-ink-faint focus:border-white/[0.22]"
            aria-label="Backup code"
          />
          <Button className="mt-2.5 w-full" onClick={() => check(code)} disabled={!code.trim()}>
            Check code
          </Button>
          {error && <p className="mt-3 text-[13.5px] text-bad">{error}</p>}
        </div>
      )}
    </Modal>
  );
}
