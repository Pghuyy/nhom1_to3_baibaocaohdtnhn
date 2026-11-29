import { useEffect, useRef, useState } from 'react';
import { Bird, Check, Music2, VolumeX, Waves } from 'lucide-react';
import {
  AMBIENT_MODE_OPTIONS,
  type AmbientSoundMode,
  getAmbientSoundMode,
  isSoundEnabled,
  playWaterDrop,
  setAmbientSoundMode,
  subscribeAudioPreferences,
  unlockAndSyncAmbient,
} from '../utils/soundEffects';

interface AmbientSoundControlProps {
  compactOnMobile?: boolean;
}

function ModeIcon({
  mode,
  soundEnabled,
}: {
  mode: AmbientSoundMode;
  soundEnabled: boolean;
}) {
  if (!soundEnabled || mode === 'off') {
    return <VolumeX className="h-4 w-4 text-[#557386]" aria-hidden="true" />;
  }
  if (mode === 'water') {
    return <Waves className="h-4 w-4 text-[#173B52]" aria-hidden="true" />;
  }
  if (mode === 'birds') {
    return <Bird className="h-4 w-4 text-[#173B52]" aria-hidden="true" />;
  }
  return <Music2 className="h-4 w-4 text-[#173B52]" aria-hidden="true" />;
}

export function AmbientSoundControl({
  compactOnMobile = true,
}: AmbientSoundControlProps) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AmbientSoundMode>(() =>
    getAmbientSoundMode()
  );
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sync = () => {
      setMode(getAmbientSoundMode());
      setSoundOn(isSoundEnabled());
    };
    sync();
    return subscribeAudioPreferences(sync);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('pointerdown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const activeOption =
    AMBIENT_MODE_OPTIONS.find((opt) => opt.id === mode) ??
    AMBIENT_MODE_OPTIONS[0];

  const handleSelectMode = (nextMode: AmbientSoundMode) => {
    setAmbientSoundMode(nextMode);
    unlockAndSyncAmbient();
    if (nextMode !== 'off') {
      playWaterDrop();
    }
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          unlockAndSyncAmbient();
          setOpen((prev) => !prev);
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Chọn nhạc nền Quảng Ninh (${soundOn ? activeOption.label : 'Đang tắt'})`}
        title={`Nhạc nền: ${soundOn ? activeOption.label : 'Đang tắt âm thanh'}`}
        className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#B9E5F5] bg-white/95 text-xs font-medium text-[#173B52] transition-colors hover:border-[#91D5ED] hover:bg-[#DDF3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173B52] ${
          compactOnMobile ? 'min-w-[44px] px-2.5 sm:px-3.5' : 'px-3.5'
        }`}
      >
        <ModeIcon mode={mode} soundEnabled={soundOn} />
        <span className={compactOnMobile ? 'hidden lg:inline' : 'inline'}>
          {soundOn ? activeOption.shortLabel : 'Đang tắt'}
        </span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Chế độ nhạc nền thiên nhiên Quảng Ninh"
          className="absolute right-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-24px)] rounded-3xl border border-[#B9E5F5] bg-[#FFFFFF] p-2 shadow-[0_20px_48px_-12px_rgba(23,59,82,0.28)]"
        >
          <div className="px-3 py-2 border-b border-[#B9E5F5]/80">
            <p className="text-[11px] font-semibold tracking-wide text-[#557386] uppercase">
              Nhạc nền Quảng Ninh
            </p>
          </div>
          <div className="mt-1 space-y-1">
            {AMBIENT_MODE_OPTIONS.map((option) => {
              const isSelected = soundOn
                ? mode === option.id
                : option.id === 'off';
              return (
                <button
                  key={option.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectMode(option.id)}
                  className={`w-full flex items-start gap-2.5 rounded-2xl px-3 py-2.5 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#DDF3FC] text-[#173B52]'
                      : 'text-[#173B52] hover:bg-white'
                  }`}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white border border-[#B9E5F5]">
                    <ModeIcon mode={option.id} soundEnabled={true} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-[#173B52]">
                      {option.label}
                    </span>
                    <span className="block text-[11px] leading-snug text-[#557386]">
                      {option.description}
                    </span>
                  </span>
                  {isSelected && (
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#125C45]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
