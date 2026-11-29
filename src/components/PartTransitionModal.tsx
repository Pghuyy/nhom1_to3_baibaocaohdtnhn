import { useEffect } from 'react';
import { ArrowRight, Compass, LayoutDashboard, RotateCcw, Sparkles } from 'lucide-react';
import {
  playFinalPartCompleteTinh,
  playSectionCompleteTinh,
  playWaterDrop,
} from '../utils/soundEffects';

interface PartTransitionModalProps {
  isOpen: boolean;
  eyebrow: string;
  title: string;
  message: string;
  nextLabel: string;
  reviewLabel?: string;
  isFinalPart?: boolean;
  onReview: () => void;
  onNext: () => void;
}

export function PartTransitionModal({
  isOpen,
  eyebrow,
  title,
  message,
  nextLabel,
  reviewLabel = 'Xem lại',
  isFinalPart = false,
  onReview,
  onNext,
}: PartTransitionModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    if (isFinalPart) {
      playFinalPartCompleteTinh();
    } else {
      playSectionCompleteTinh();
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playWaterDrop();
        onReview();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isFinalPart, onReview]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="part-transition-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#173B52]/40 backdrop-blur-[4px] p-4 sm:p-6"
    >
      <div className="w-full max-w-md sm:max-w-lg rounded-[32px] border border-white/90 bg-gradient-to-br from-[#F5FBFF] via-white to-[#D7F4EA]/90 p-6 sm:p-8 text-center shadow-[0_24px_64px_-16px_rgba(23,59,82,0.35)]">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#91D5ED]/60 bg-gradient-to-br from-[#DDF3FC] to-[#D7F4EA] text-[#173B52] shadow-xs">
          {isFinalPart ? (
            <Sparkles className="h-7 w-7 text-[#173B52]" aria-hidden="true" />
          ) : (
            <Compass className="h-7 w-7 text-[#173B52]" aria-hidden="true" />
          )}
        </div>

        <p className="mt-4 font-mono-tabular text-xs font-semibold tracking-wider text-[#557386] uppercase">
          {eyebrow}
        </p>

        <h2
          id="part-transition-title"
          className="mt-2 font-display text-2xl font-semibold leading-snug text-[#173B52] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-[#557386] sm:text-base">
          {message}
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => {
              playWaterDrop();
              onNext();
            }}
            className="liquid-glass-cta min-h-[58px] w-full inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm sm:text-base font-bold tracking-wide text-[#173B52] transition-all active:scale-[0.98]"
          >
            {isFinalPart && (
              <LayoutDashboard className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <span>{nextLabel}</span>
            {!isFinalPart && (
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              playWaterDrop();
              onReview();
            }}
            className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#B9E5F5] bg-white px-6 py-3 text-sm font-semibold text-[#173B52] transition-colors hover:border-[#91D5ED] hover:bg-[#DDF3FC]"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{reviewLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
