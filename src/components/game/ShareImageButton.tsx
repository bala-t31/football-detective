import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { ShareCardData } from '@/game/shareCard';
import { shareCard, shareImage } from '@/game/share';
import { isNative } from '@/utils/native';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

export function ShareImageButton({
  data,
  render,
  label = 'Share image',
  className = '',
}: {
  data?: () => ShareCardData;
  /** A custom image (e.g. the player card) instead of a result card. */
  render?: () => Promise<Blob>;
  label?: string;
  className?: string;
}) {
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const run = async () => {
    setBusy(true);
    try {
      const url = isNative() ? undefined : window.location.origin + window.location.pathname;
      const res = render ? await shareImage(await render(), url) : data ? await shareCard(data(), url) : 'failed';
      if (res === 'downloaded') toast('Image saved. Post it anywhere', 'success');
      else if (res === 'failed') toast('Couldn’t share the image here', 'error');
    } catch {
      toast('Couldn’t make the image', 'error');
    } finally {
      setBusy(false);
    }
  };
  return (
    <Button variant="primary" size="lg" className={className} onClick={run} disabled={busy} icon={<ImageIcon size={18} />}>
      {busy ? 'Making image…' : label}
    </Button>
  );
}
