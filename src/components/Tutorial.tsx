import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Eye, Flame, Lightbulb, Search } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { FeedbackGrid } from '@/components/game/FeedbackGrid';
import { getPlayer } from '@/data';
import { compareGuess } from '@/game/feedback';
import { createRound } from '@/game/engine';
import { REVEAL_ANSWER_COST } from '@/game/scoring';
import { storage } from '@/utils/storage';
import { MOTION, ease, isReducedMotion } from '@/ui/motion';

export const TUTORIAL_KEY = 'tutorial.v1';
/** Opens the tutorial from anywhere (About page). */
export const openTutorial = () => window.dispatchEvent(new Event('fd:tutorial'));

/** Players almost everyone knows, for the first case. */
export const EASY_FIRST_CASE = [
  'cristiano-ronaldo',
  'kylian-mbappe',
  'erling-haaland',
  'mohamed-salah',
  'zlatan-ibrahimovic',
  'ronaldinho',
  'david-beckham',
  'wayne-rooney',
];

/** Starts a practice round on a famous player and returns where to go. */
export function startEasyCase(): void {
  const ids = EASY_FIRST_CASE.filter((id) => getPlayer(id));
  const id = ids[Math.floor(Math.random() * ids.length)];
  storage.set('round.active.practice', createRound('practice', { playerId: id }));
  window.dispatchEvent(new Event('fd:challenge')); // reloads an open game screen
  window.location.hash = '#/play/practice';
}

// The worked example: guessing Neymar when the mystery player is Messi.
const demoTarget = getPlayer('lionel-messi');
const demoGuess = getPlayer('neymar');
const demo = demoTarget && demoGuess ? [compareGuess(demoGuess, demoTarget)] : [];

const STEPS = ['find', 'colours', 'stuck'] as const;

export function Tutorial({ firstRun }: { firstRun: boolean }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Without working storage it would come back on every launch, so it waits for the About page.
    if (firstRun && storage.available() && !storage.get<boolean>(TUTORIAL_KEY, false)) {
      const t = window.setTimeout(() => setOpen(true), 600);
      return () => window.clearTimeout(t);
    }
    if (!firstRun) storage.set(TUTORIAL_KEY, true); // existing players skip it
  }, [firstRun]);

  useEffect(() => {
    const show = () => {
      setStep(0);
      setOpen(true);
    };
    window.addEventListener('fd:tutorial', show);
    return () => window.removeEventListener('fd:tutorial', show);
  }, []);

  const close = () => {
    storage.set(TUTORIAL_KEY, true);
    setOpen(false);
  };
  const last = step === STEPS.length - 1;

  return (
    <Modal
      open={open}
      onClose={close}
      title={['Find the mystery footballer', 'Every guess tells you something', 'Stuck? You have options'][step]}
      footer={
        <div className="grid gap-2.5">
          {last ? (
            <>
              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  close();
                  startEasyCase();
                }}
              >
                Play an easy first case
              </Button>
              <Button variant="ghost" onClick={close}>
                Go to today&apos;s case
              </Button>
            </>
          ) : (
            <>
              <Button variant="primary" size="lg" icon={<ArrowRight size={18} />} onClick={() => setStep((s) => s + 1)}>
                Next
              </Button>
              <Button variant="ghost" onClick={close}>
                Skip
              </Button>
            </>
          )}
          <div className="mt-1 flex justify-center gap-1.5" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
            {STEPS.map((s, i) => (
              <span key={s} className={`h-1.5 rounded-full transition-all ${i === step ? 'w-5 bg-lime' : 'w-1.5 bg-white/20'}`} />
            ))}
          </div>
        </div>
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={isReducedMotion() ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: ease(MOTION.fadeOut) }}
          transition={ease(MOTION.enter)}
        >
          {step === 0 && (
            <div className="space-y-4 text-[15px] leading-relaxed text-ink-muted">
              <div className="rounded-[22px] border border-lime/25 bg-lime/[0.07] p-4">
                <p className="text-[12.5px] font-semibold text-lime">Clue 1</p>
                <p className="mt-1 text-[16px] text-ink">Won the Champions League with three different clubs.</p>
              </div>
              <p className="flex gap-3">
                <Search size={18} className="mt-1 shrink-0 text-lime" />
                <span>
                  Every case starts with a clue about a mystery player. <span className="text-ink">Type any footballer&apos;s name</span> to guess. You have six guesses.
                </span>
              </p>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4 text-[14.5px] leading-relaxed text-ink-muted">
              <p>
                Say the mystery player is Messi and you guess <span className="text-ink">Neymar</span>:
              </p>
              {demo.length > 0 && <FeedbackGrid feedback={demo} maxAttempts={1} />}
              <ul className="space-y-2.5">
                <li className="flex gap-3">
                  <span className="mt-1 h-4 w-4 shrink-0 rounded-md border border-ok/45 bg-ok/30" />
                  <span>
                    <span className="font-semibold text-ink">Green</span> is a match.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-4 w-4 shrink-0 rounded-md border border-warn/45 bg-warn/25" />
                  <span>
                    <span className="font-semibold text-ink">Yellow</span> is close: same continent, a similar position, or a club or league they both played in.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 w-4 shrink-0 text-center font-bold text-ink">↑↓</span>
                  <span>
                    <span className="font-semibold text-ink">Arrows</span> on Era say whether the mystery player played earlier or later.
                  </span>
                </li>
              </ul>
            </div>
          )}

          {step === 2 && (
            <ul className="space-y-4 text-[15px] leading-relaxed text-ink-muted">
              <li className="flex gap-3">
                <Lightbulb size={18} className="mt-1 shrink-0 text-lime" />
                <span>
                  <span className="font-semibold text-ink">Reveal another clue.</span> Each one is more specific and costs a little XP.
                </span>
              </li>
              <li className="flex gap-3">
                <Eye size={18} className="mt-1 shrink-0 text-lime" />
                <span>
                  <span className="font-semibold text-ink">Reveal the player</span> if you&apos;re completely stuck. It costs {REVEAL_ANSWER_COST} XP.
                </span>
              </li>
              <li className="flex gap-3">
                <Flame size={18} className="mt-1 shrink-0 text-lime" />
                <span>
                  <span className="font-semibold text-ink">One daily case, same for everyone.</span> Solve it every day to build a streak. Practice and the other modes are unlimited.
                </span>
              </li>
            </ul>
          )}
        </motion.div>
      </AnimatePresence>
    </Modal>
  );
}
