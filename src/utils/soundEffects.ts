import type * as ToneType from 'tone';

export const SOUND_STORAGE_KEY = 'blue_trace_sound_enabled_v1';
export const AMBIENT_MODE_STORAGE_KEY = 'blue_trace_ambient_mode_v1';

export type AmbientSoundMode = 'nature' | 'water' | 'birds' | 'off';

export interface AmbientModeOption {
  id: AmbientSoundMode;
  label: string;
  shortLabel: string;
  description: string;
}

export const AMBIENT_MODE_OPTIONS: AmbientModeOption[] = [
  {
    id: 'nature',
    label: 'Suối & Chim Quảng Ninh',
    shortLabel: 'Suối & Chim',
    description: 'Tiếng nước chảy nhẹ hòa cùng chim hót rừng vịnh',
  },
  {
    id: 'water',
    label: 'Tiếng nước chảy nhẹ',
    shortLabel: 'Nước chảy',
    description: 'Dòng suối Ba Chẽ và sóng êm vịnh Hạ Long',
  },
  {
    id: 'birds',
    label: 'Tiếng chim hót Quảng Ninh',
    shortLabel: 'Chim hót',
    description: 'Tiếng chim rừng ngập mặn Đồng Rui & Bái Tử Long',
  },
  {
    id: 'off',
    label: 'Tắt nhạc nền',
    shortLabel: 'Tắt nhạc',
    description: 'Chỉ giữ âm thanh tương tác và tiếng “tinh”',
  },
];

let inMemorySoundEnabled = true;
let inMemoryAmbientMode: AmbientSoundMode = 'nature';
const preferenceListeners = new Set<() => void>();

function notifyPreferenceListeners(): void {
  preferenceListeners.forEach((listener) => {
    try {
      listener();
    } catch {
      // Ignore listener errors
    }
  });
}

export function subscribeAudioPreferences(listener: () => void): () => void {
  preferenceListeners.add(listener);
  return () => {
    preferenceListeners.delete(listener);
  };
}

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') {
    return inMemorySoundEnabled;
  }
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (raw === '0' || raw === 'false') return false;
    if (raw === '1' || raw === 'true') return true;
    return inMemorySoundEnabled;
  } catch {
    return inMemorySoundEnabled;
  }
}

export function getAmbientSoundMode(): AmbientSoundMode {
  if (typeof window === 'undefined') {
    return inMemoryAmbientMode;
  }
  try {
    const raw = window.localStorage.getItem(AMBIENT_MODE_STORAGE_KEY);
    if (raw === 'nature' || raw === 'water' || raw === 'birds' || raw === 'off') {
      return raw;
    }
    return inMemoryAmbientMode;
  } catch {
    return inMemoryAmbientMode;
  }
}

export function setSoundEnabled(enabled: boolean): boolean {
  inMemorySoundEnabled = Boolean(enabled);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        SOUND_STORAGE_KEY,
        inMemorySoundEnabled ? '1' : '0'
      );
    } catch {
      // Ignore storage errors
    }
    syncAmbientLayers();
  }
  notifyPreferenceListeners();
  return inMemorySoundEnabled;
}

export function toggleSoundEnabled(): boolean {
  return setSoundEnabled(!isSoundEnabled());
}

export function setAmbientSoundMode(mode: AmbientSoundMode): AmbientSoundMode {
  inMemoryAmbientMode = mode;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(AMBIENT_MODE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
    if (mode !== 'off' && !isSoundEnabled()) {
      setSoundEnabled(true);
    } else {
      syncAmbientLayers();
    }
  }
  notifyPreferenceListeners();
  return inMemoryAmbientMode;
}

export function isAmbientActive(): boolean {
  return isSoundEnabled() && getAmbientSoundMode() !== 'off';
}

// ---------------------------------------------------------------------------
// Tone.js Audio Engine (lazy-loaded & started strictly after user gesture)
// ---------------------------------------------------------------------------

interface ToneAudioGraph {
  Tone: typeof ToneType;
  masterReverb: ToneType.Reverb;
  waterBus: ToneType.Gain;
  birdBus: ToneType.Gain;
  chimeSynth: ToneType.PolySynth;
  overtoneSynth: ToneType.PolySynth;
  sfxSynth: ToneType.PolySynth;
  birdSynth: ToneType.Synth;
  swipeNoise: ToneType.Noise;
  swipeFilter: ToneType.Filter;
  swipeGain: ToneType.Gain;
}

let graph: ToneAudioGraph | null = null;
let graphInitPromise: Promise<ToneAudioGraph | null> | null = null;
let birdTimerId: number | null = null;
let autoStartWired = false;
let ambientCurrentlyPlaying = false;

export function isAmbientPlaying(): boolean {
  return ambientCurrentlyPlaying && isAmbientActive();
}

async function ensureToneGraph(): Promise<ToneAudioGraph | null> {
  if (typeof window === 'undefined') return null;

  if (graph) {
    if (graph.Tone.getContext().state !== 'running') {
      try {
        await graph.Tone.start();
      } catch {
        // Browser may still require a direct user gesture
      }
    }
    return graph;
  }

  if (graphInitPromise) {
    return graphInitPromise;
  }

  graphInitPromise = (async () => {
    try {
      const Tone = await import('tone');
      await Tone.start();

      const masterReverb = new Tone.Reverb({
        decay: 2.4,
        preDelay: 0.02,
        wet: 0.34,
      }).toDestination();
      await masterReverb.ready;

      // 1) Gentle flowing water layer (sculpted pink noise + dual slow LFO filters)
      const waterBus = new Tone.Gain(0).connect(masterReverb);

      const streamNoiseDeep = new Tone.Noise('pink');
      const streamFilterDeep = new Tone.Filter({
        type: 'bandpass',
        frequency: 340,
        Q: 1.15,
      });
      const streamGainDeep = new Tone.Gain(0.085);
      const lfoDeep = new Tone.LFO({ frequency: 0.11, min: 240, max: 490 });
      lfoDeep.connect(streamFilterDeep.frequency);
      streamNoiseDeep.chain(streamFilterDeep, streamGainDeep, waterBus);

      const streamNoiseSparkle = new Tone.Noise('pink');
      const streamFilterSparkle = new Tone.Filter({
        type: 'bandpass',
        frequency: 1350,
        Q: 1.85,
      });
      const streamGainSparkle = new Tone.Gain(0.032);
      const lfoSparkle = new Tone.LFO({ frequency: 0.19, min: 880, max: 1920 });
      lfoSparkle.connect(streamFilterSparkle.frequency);
      streamNoiseSparkle.chain(streamFilterSparkle, streamGainSparkle, waterBus);

      streamNoiseDeep.start();
      streamNoiseSparkle.start();
      lfoDeep.start();
      lfoSparkle.start();

      // 2) Quảng Ninh coastal/woodland birdsong + airy breeze bed
      const birdBus = new Tone.Gain(0).connect(masterReverb);

      const breezeNoise = new Tone.Noise('brown');
      const breezeFilter = new Tone.Filter({
        type: 'lowpass',
        frequency: 360,
        Q: 0.7,
      });
      const breezeGain = new Tone.Gain(0.022);
      breezeNoise.chain(breezeFilter, breezeGain, birdBus);
      breezeNoise.start();

      const birdSynth = new Tone.Synth({
        oscillator: { type: 'sine' },
        envelope: {
          attack: 0.015,
          decay: 0.12,
          sustain: 0.28,
          release: 0.22,
        },
        volume: -17,
      }).connect(birdBus);

      // 3) Cheerful 'tinh!' crystalline bell chime + overtone sparkle
      const chimeSynth = new Tone.PolySynth({
        maxPolyphony: 32,
        voice: Tone.Synth,
        options: {
          oscillator: { type: 'sine' },
          envelope: {
            attack: 0.004,
            decay: 0.35,
            sustain: 0.02,
            release: 0.55,
          },
          volume: -10,
        },
      }).connect(masterReverb);

      const overtoneSynth = new Tone.PolySynth({
        maxPolyphony: 24,
        voice: Tone.Synth,
        options: {
          oscillator: { type: 'triangle' },
          envelope: {
            attack: 0.004,
            decay: 0.2,
            sustain: 0,
            release: 0.38,
          },
          volume: -18,
        },
      }).connect(masterReverb);

      // 4) Crisp UI & quiz feedback synth + water-swipe filtered noise
      const sfxSynth = new Tone.PolySynth({
        maxPolyphony: 32,
        voice: Tone.Synth,
        options: {
          oscillator: { type: 'triangle' },
          envelope: {
            attack: 0.008,
            decay: 0.16,
            sustain: 0.04,
            release: 0.28,
          },
          volume: -13,
        },
      }).connect(masterReverb);

      const swipeGain = new Tone.Gain(0).toDestination();
      const swipeFilter = new Tone.Filter({
        type: 'bandpass',
        frequency: 600,
        Q: 2.2,
      });
      const swipeNoise = new Tone.Noise('pink');
      swipeNoise.chain(swipeFilter, swipeGain);
      swipeNoise.start();

      graph = {
        Tone,
        masterReverb,
        waterBus,
        birdBus,
        chimeSynth,
        overtoneSynth,
        sfxSynth,
        birdSynth,
        swipeNoise,
        swipeFilter,
        swipeGain,
      };

      syncAmbientLayers();
      return graph;
    } catch {
      graphInitPromise = null;
      return null;
    }
  })();

  return graphInitPromise;
}

function triggerQuangNinhBirdMotif(activeGraph: ToneAudioGraph): void {
  const { Tone, birdSynth } = activeGraph;
  const now = Tone.now() + 0.02;
  const motifIndex = Math.floor(Math.random() * 5);

  try {
    if (motifIndex === 0) {
      // Chào mào 3-note rising cheerful call
      birdSynth.triggerAttackRelease(2080, 0.11, now, 0.55);
      birdSynth.frequency.setValueAtTime(2080, now);
      birdSynth.frequency.exponentialRampToValueAtTime(2720, now + 0.09);

      birdSynth.triggerAttackRelease(2320, 0.12, now + 0.16, 0.6);
      birdSynth.frequency.setValueAtTime(2320, now + 0.16);
      birdSynth.frequency.exponentialRampToValueAtTime(3080, now + 0.25);

      birdSynth.triggerAttackRelease(2820, 0.18, now + 0.34, 0.5);
      birdSynth.frequency.setValueAtTime(2820, now + 0.34);
      birdSynth.frequency.exponentialRampToValueAtTime(3460, now + 0.48);
    } else if (motifIndex === 1) {
      // Chích chòe melodic descending glide + bright answer
      birdSynth.triggerAttackRelease(3180, 0.16, now, 0.5);
      birdSynth.frequency.setValueAtTime(3180, now);
      birdSynth.frequency.exponentialRampToValueAtTime(2280, now + 0.14);

      birdSynth.triggerAttackRelease(2520, 0.12, now + 0.24, 0.58);
      birdSynth.frequency.setValueAtTime(2520, now + 0.24);
      birdSynth.frequency.exponentialRampToValueAtTime(3280, now + 0.34);
    } else if (motifIndex === 2) {
      // Chim biển Bái Tử Long spacious call
      birdSynth.triggerAttackRelease(1780, 0.18, now, 0.45);
      birdSynth.frequency.setValueAtTime(1780, now);
      birdSynth.frequency.exponentialRampToValueAtTime(2260, now + 0.15);

      birdSynth.triggerAttackRelease(2140, 0.2, now + 0.32, 0.4);
      birdSynth.frequency.setValueAtTime(2140, now + 0.32);
      birdSynth.frequency.exponentialRampToValueAtTime(1680, now + 0.49);
    } else if (motifIndex === 3) {
      // Vành khuyên Đồng Rui crisp double chirp
      birdSynth.triggerAttackRelease(3050, 0.08, now, 0.48);
      birdSynth.frequency.setValueAtTime(3050, now);
      birdSynth.frequency.exponentialRampToValueAtTime(3680, now + 0.07);

      birdSynth.triggerAttackRelease(3200, 0.09, now + 0.14, 0.52);
      birdSynth.frequency.setValueAtTime(3200, now + 0.14);
      birdSynth.frequency.exponentialRampToValueAtTime(3820, now + 0.22);
    } else {
      // Sơn ca Ba Chẽ soft 4-note trill
      [0, 0.1, 0.2, 0.31].forEach((offset, idx) => {
        const startF = idx % 2 === 0 ? 2480 : 2920;
        const endF = idx % 2 === 0 ? 2980 : 2540;
        birdSynth.triggerAttackRelease(startF, 0.075, now + offset, 0.44);
        birdSynth.frequency.setValueAtTime(startF, now + offset);
        birdSynth.frequency.exponentialRampToValueAtTime(endF, now + offset + 0.065);
      });
    }
  } catch {
    // Ignore synth timing overlaps
  }
}

function stopBirdLoop(): void {
  if (typeof window !== 'undefined' && birdTimerId !== null) {
    window.clearTimeout(birdTimerId);
    birdTimerId = null;
  }
}

function startBirdLoop(): void {
  if (typeof window === 'undefined' || birdTimerId !== null) return;

  const scheduleNext = (initialDelayMs?: number) => {
    const delayMs =
      initialDelayMs ?? Math.round(2400 + Math.random() * 3400);
    birdTimerId = window.setTimeout(() => {
      birdTimerId = null;
      const mode = getAmbientSoundMode();
      if (
        graph &&
        isSoundEnabled() &&
        (mode === 'nature' || mode === 'birds')
      ) {
        triggerQuangNinhBirdMotif(graph);
        scheduleNext();
      }
    }, delayMs);
  };

  scheduleNext(650);
}

function syncAmbientLayers(): void {
  if (!graph) return;
  const soundOn = isSoundEnabled();
  const mode = getAmbientSoundMode();

  const wantWater = soundOn && (mode === 'nature' || mode === 'water');
  const wantBirds = soundOn && (mode === 'nature' || mode === 'birds');

  const now = graph.Tone.now();
  try {
    graph.waterBus.gain.cancelScheduledValues(now);
    graph.waterBus.gain.rampTo(wantWater ? 0.85 : 0, wantWater ? 0.9 : 0.35);

    graph.birdBus.gain.cancelScheduledValues(now);
    graph.birdBus.gain.rampTo(wantBirds ? 0.9 : 0, wantBirds ? 0.7 : 0.3);
  } catch {
    // Ignore ramp errors
  }

  if (wantBirds) {
    startBirdLoop();
  } else {
    stopBirdLoop();
  }

  const nextPlaying = wantWater || wantBirds;
  if (nextPlaying !== ambientCurrentlyPlaying) {
    ambientCurrentlyPlaying = nextPlaying;
    notifyPreferenceListeners();
  }
}

/**
 * Unlocks Web Audio / Tone.js on user interaction and starts the gentle
 * Quảng Ninh nature ambient soundscape if enabled.
 */
export function unlockAndSyncAmbient(): void {
  if (typeof window === 'undefined') return;
  void ensureToneGraph().then((active) => {
    if (active) {
      syncAmbientLayers();
    }
  });
}

/**
 * Registers one-time interaction listeners so the Quảng Ninh water/bird
 * ambient soundtrack fades in smoothly on the user's very first tap or key.
 */
export function initAmbientAutoStart(): () => void {
  if (typeof window === 'undefined' || autoStartWired) {
    return () => {};
  }
  autoStartWired = true;

  const handleFirstGesture = () => {
    window.removeEventListener('pointerdown', handleFirstGesture);
    window.removeEventListener('keydown', handleFirstGesture);
    if (isSoundEnabled()) {
      unlockAndSyncAmbient();
    }
  };

  window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
  window.addEventListener('keydown', handleFirstGesture, { passive: true });

  return () => {
    window.removeEventListener('pointerdown', handleFirstGesture);
    window.removeEventListener('keydown', handleFirstGesture);
    autoStartWired = false;
  };
}

function withSfxReady(callback: (active: ToneAudioGraph) => void): void {
  if (typeof window === 'undefined' || !isSoundEnabled()) return;
  void ensureToneGraph().then((active) => {
    if (!active || !isSoundEnabled()) return;
    try {
      callback(active);
    } catch {
      // Ignore transient audio playback errors
    }
  });
}

// ---------------------------------------------------------------------------
// Public Sound Effects (SFX)
// ---------------------------------------------------------------------------

/**
 * Cheerful crystal-clear 'tinh!' bell chime played when completing each
 * content section (FieldJournal, Quiz, and Parts 01-05 of KnowledgeLibrary).
 */
export function playSectionCompleteTinh(): void {
  withSfxReady(({ Tone, chimeSynth, overtoneSynth }) => {
    const now = Tone.now() + 0.01;
    // Crisp high 'tinh!' crystalline bell interval (E6 -> B6) + octave shimmer
    chimeSynth.triggerAttackRelease('E6', '8n', now, 0.85);
    overtoneSynth.triggerAttackRelease('E7', '16n', now, 0.45);
    chimeSynth.triggerAttackRelease('B6', '4n', now + 0.075, 0.72);
    overtoneSynth.triggerAttackRelease('E7', '8n', now + 0.075, 0.35);
  });
}

/**
 * Bright 'tinh!' chime cascading into a joyful celebration melody when
 * finishing the final section (Part 05) or completing all practical commitments.
 */
export function playFinalPartCompleteTinh(): void {
  withSfxReady(({ Tone, chimeSynth, overtoneSynth, sfxSynth }) => {
    const now = Tone.now() + 0.01;
    // Immediate cheerful 'tinh!'
    chimeSynth.triggerAttackRelease('E6', '8n', now, 0.9);
    overtoneSynth.triggerAttackRelease('E7', '16n', now, 0.5);
    chimeSynth.triggerAttackRelease('B6', '4n', now + 0.075, 0.8);

    // Followed by uplifting celebration cascade
    const notes = ['C5', 'E5', 'G5', 'B5', 'C6', 'E6'];
    notes.forEach((note, idx) => {
      sfxSynth.triggerAttackRelease(note, '8n', now + 0.24 + idx * 0.065, 0.68);
    });
  });
}

/** Crystalline water-droplet plink for UI taps, toggles, and opening articles */
export function playWaterDrop(): void {
  withSfxReady(({ Tone, chimeSynth }) => {
    const now = Tone.now() + 0.005;
    chimeSynth.triggerAttackRelease(784, 0.07, now, 0.45);
    chimeSynth.triggerAttackRelease(1318.5, 0.1, now + 0.032, 0.38);
  });
}

/** Uplifting ocean chord when beginning the journey */
export function playJourneyStart(): void {
  withSfxReady(({ Tone, sfxSynth, chimeSynth }) => {
    const now = Tone.now() + 0.01;
    ['C5', 'E5', 'G5', 'C6'].forEach((note, idx) => {
      sfxSynth.triggerAttackRelease(note, '8n', now + idx * 0.065, 0.65);
    });
    chimeSynth.triggerAttackRelease('E6', '4n', now + 0.26, 0.5);
  });
}

/** Gentle water-ripple whoosh when swiping through journal slides */
export function playSlideSwipe(): void {
  withSfxReady(({ Tone, swipeFilter, swipeGain, chimeSynth }) => {
    const now = Tone.now();
    swipeFilter.frequency.setValueAtTime(520, now);
    swipeFilter.frequency.exponentialRampToValueAtTime(1450, now + 0.16);
    swipeGain.gain.setValueAtTime(0.001, now);
    swipeGain.gain.linearRampToValueAtTime(0.055, now + 0.035);
    swipeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    chimeSynth.triggerAttackRelease(587.33, 0.09, now, 0.28);
  });
}

/** Crisp bubble tap when choosing a quiz answer option */
export function playQuizSelect(): void {
  withSfxReady(({ Tone, chimeSynth }) => {
    const now = Tone.now();
    chimeSynth.triggerAttackRelease(660, 0.065, now, 0.38);
  });
}

/** Bright sparkling chime for a correct quiz answer */
export function playQuizCorrect(): void {
  withSfxReady(({ Tone, chimeSynth }) => {
    const now = Tone.now() + 0.005;
    ['D5', 'F#5', 'A5', 'D6'].forEach((note, idx) => {
      chimeSynth.triggerAttackRelease(note, '8n', now + idx * 0.052, 0.62);
    });
  });
}

/** Gentle low double-tap for an incorrect quiz answer */
export function playQuizWrong(): void {
  withSfxReady(({ Tone, sfxSynth }) => {
    const now = Tone.now() + 0.005;
    sfxSynth.triggerAttackRelease('E4', '16n', now, 0.5);
    sfxSynth.triggerAttackRelease('C4', '8n', now + 0.11, 0.45);
  });
}

/** Plays the cheerful 'tinh!' completion chime when a section modal opens */
export function playModalPop(): void {
  playSectionCompleteTinh();
}

/** Joyful ocean-sparkle cascade on Quiz completion or finishing all parts */
export function playCelebrationFanfare(): void {
  playFinalPartCompleteTinh();
}
