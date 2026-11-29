import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceFromStage,
  calculateQuizScore,
  canAccessStage,
  createInitialJourneyState,
  filterArticles,
  formatElapsedTime,
  parseInitialStateWithSearch,
  reorderMediaItems,
  setCoverMediaItem,
} from './journeyState';
import {
  fireWelcomeConfettiOnce,
  resetSessionConfettiEvents,
  SESSION_CONFETTI_KEYS,
} from './confettiEffects';
import { ARTICLES } from '../data/articleData';
import type { Article, MediaItem, QuizQuestion } from '../types/journey';

test('dashboard is strictly locked until all four earlier stages are completed', () => {
  let state = createInitialJourneyState();
  assert.equal(canAccessStage('intro', state), true);
  assert.equal(canAccessStage('field-journal', state), false);
  assert.equal(canAccessStage('dashboard', state), false);

  state = advanceFromStage(state, 'intro');
  assert.equal(state.currentStage, 'field-journal');
  assert.equal(canAccessStage('field-journal', state), true);
  assert.equal(canAccessStage('quiz', state), false);

  state = advanceFromStage(state, 'field-journal');
  state = advanceFromStage(state, 'quiz');
  assert.equal(state.currentStage, 'knowledge-library');
  assert.equal(canAccessStage('dashboard', state), false);

  state = advanceFromStage(state, 'knowledge-library');
  assert.equal(state.currentStage, 'dashboard');
  assert.equal(canAccessStage('dashboard', state), true);
  assert.equal(canAccessStage('field-journal', state), true);
});

test('autostart=1 skips intro cleanly into field-journal without losing saved data', () => {
  const state = parseInitialStateWithSearch('?autostart=1', null);
  assert.equal(state.currentStage, 'field-journal');
  assert.equal(state.completedStages.includes('intro'), true);
});

test('reloading with tampered unreached dashboard stage falls back safely to intro', () => {
  const state = parseInitialStateWithSearch('', {
    currentStage: 'dashboard',
    completedStages: ['intro'],
  });
  assert.equal(state.currentStage, 'intro');
});

test('calculateQuizScore computes accurate totals and per-question correctness', () => {
  const sampleQuestions: QuizQuestion[] = [
    {
      id: 'q1',
      topicNumber: 1,
      topicLabel: 'Vai trò',
      question: 'Câu 1',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 1,
      explanation: 'Giải thích 1',
    },
    {
      id: 'q2',
      topicNumber: 2,
      topicLabel: 'Thực trạng',
      question: 'Câu 2',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 2,
      explanation: 'Giải thích 2',
    },
  ];

  const summary = calculateQuizScore(sampleQuestions, { q1: 1, q2: 0 });
  assert.equal(summary.score, 1);
  assert.equal(summary.total, 2);
  assert.equal(summary.percentage, 50);
  assert.equal(summary.answeredCount, 2);
  assert.equal(summary.resultsByQuestionId.q1, true);
  assert.equal(summary.resultsByQuestionId.q2, false);
});

test('filterArticles filters by topic part code and Vietnamese query text', () => {
  const sampleArticles: Article[] = [
    {
      id: 'part-1',
      partNumber: 1,
      partCode: 'moi-truong',
      topicTitle: 'Vai trò của môi trường',
      title: 'Môi trường sinh thái Quảng Ninh',
      subtitle: 'Vai trò nền tảng',
      summary: 'Tóm tắt',
      readTimeMinutes: 8,
      imageUrl: '/x.jpg',
      imageCaption: 'Cap',
      sections: [],
      references: [],
    },
    {
      id: 'part-3',
      partNumber: 3,
      partCode: 'thuc-trang',
      topicTitle: 'Thực trạng hiện nay',
      title: 'Rác thải nhựa và bùn khoáng vùng mỏ',
      subtitle: 'Áp lực lên vịnh Hạ Long',
      summary: 'Tóm tắt 2',
      readTimeMinutes: 9,
      imageUrl: '/y.jpg',
      imageCaption: 'Cap 2',
      sections: [],
      references: [],
    },
  ];

  assert.equal(filterArticles(sampleArticles, 'ALL', '').length, 2);
  assert.equal(filterArticles(sampleArticles, 'thuc-trang', '').length, 1);
  assert.equal(filterArticles(sampleArticles, 'ALL', 'nhựa')[0].id, 'part-3');
});

test('reorderMediaItems and setCoverMediaItem update order and cover deterministically', () => {
  const base: MediaItem[] = [
    {
      id: 'm1',
      title: 'Một',
      type: 'image',
      url: '/1.jpg',
      caption: '1',
      category: 'boi-canh',
      capturedAt: '2026',
      location: 'VN',
      order: 0,
      isPublished: true,
      isCover: true,
      storageSource: 'sample',
    },
    {
      id: 'm2',
      title: 'Hai',
      type: 'image',
      url: '/2.jpg',
      caption: '2',
      category: 'hanh-dong',
      capturedAt: '2026',
      location: 'VN',
      order: 1,
      isPublished: true,
      isCover: false,
      storageSource: 'sample',
    },
  ];

  const reordered = reorderMediaItems(base, 1, 'up');
  assert.equal(reordered[0].id, 'm2');
  assert.equal(reordered[0].order, 0);
  assert.equal(reordered[1].id, 'm1');
  assert.equal(reordered[1].order, 1);

  const covered = setCoverMediaItem(reordered, 'm2');
  assert.equal(covered[0].isCover, true);
  assert.equal(covered[1].isCover, false);
});

test('formatElapsedTime formats seconds as MM:SS and guards invalid inputs', () => {
  assert.equal(formatElapsedTime(0), '00:00');
  assert.equal(formatElapsedTime(9), '00:09');
  assert.equal(formatElapsedTime(65), '01:05');
  assert.equal(formatElapsedTime(3599), '59:59');
  assert.equal(formatElapsedTime(-12), '00:00');
  assert.equal(formatElapsedTime(Number.NaN), '00:00');
});

test('parseInitialStateWithSearch restores valid quizElapsedSeconds and defaults invalid values', () => {
  const valid = parseInitialStateWithSearch('', { quizElapsedSeconds: 47 });
  assert.equal(valid.quizElapsedSeconds, 47);

  const invalid = parseInitialStateWithSearch('', { quizElapsedSeconds: -5 });
  assert.equal(invalid.quizElapsedSeconds, 0);
});

test('fireWelcomeConfettiOnce triggers strictly once per session per event key', () => {
  resetSessionConfettiEvents();
  let appStartCount = 0;
  let quizReachCount = 0;

  assert.equal(
    fireWelcomeConfettiOnce(SESSION_CONFETTI_KEYS.appStart, () => {
      appStartCount += 1;
    }),
    true
  );
  assert.equal(
    fireWelcomeConfettiOnce(SESSION_CONFETTI_KEYS.appStart, () => {
      appStartCount += 1;
    }),
    false
  );
  assert.equal(appStartCount, 1);

  assert.equal(
    fireWelcomeConfettiOnce(SESSION_CONFETTI_KEYS.quizReach, () => {
      quizReachCount += 1;
    }),
    true
  );
  assert.equal(
    fireWelcomeConfettiOnce(SESSION_CONFETTI_KEYS.quizReach, () => {
      quizReachCount += 1;
    }),
    false
  );
  assert.equal(quizReachCount, 1);
});

test('ARTICLES contains exactly 5 deep Quảng Ninh essays covering parts 1 to 5 without Nhóm labels', () => {
  assert.equal(ARTICLES.length, 5);
  ARTICLES.forEach((article, index) => {
    assert.equal(article.partNumber, index + 1);
    const fullText = [
      article.title,
      article.subtitle,
      article.summary,
      ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs, s.highlight ?? '']),
    ].join(' ');
    assert.equal(fullText.includes('Quảng Ninh'), true);
    assert.equal(/Nhóm\s+[A-F]\b/.test(fullText), false);
    assert.ok(article.sections.length >= 4);
    assert.ok(fullText.length >= 3000, `Essay ${article.id} should be deep and substantial`);
  });
});

test('DEFAULT_MEDIA_ITEMS in mediaData focuses exclusively on Quảng Ninh storytelling', async () => {
  const { DEFAULT_MEDIA_ITEMS } = await import('../data/mediaData');
  assert.equal(DEFAULT_MEDIA_ITEMS.length, 4);
  for (const item of DEFAULT_MEDIA_ITEMS) {
    const combined = `${item.title} ${item.location} ${item.caption}`;
    assert.equal(
      combined.includes('Quảng Ninh'),
      true,
      `Media item ${item.id} must reference Quảng Ninh`
    );
    assert.ok(item.caption.length >= 160, `Media item ${item.id} needs rich storytelling caption`);
  }
});

test('soundEffects preference toggles cleanly and Tone.js playback helpers are safe in Node', async () => {
  const {
    AMBIENT_MODE_OPTIONS,
    getAmbientSoundMode,
    isAmbientActive,
    isSoundEnabled,
    setAmbientSoundMode,
    setSoundEnabled,
    toggleSoundEnabled,
    unlockAndSyncAmbient,
    playSectionCompleteTinh,
    playFinalPartCompleteTinh,
    playWaterDrop,
    playJourneyStart,
    playSlideSwipe,
    playQuizSelect,
    playQuizCorrect,
    playQuizWrong,
    playModalPop,
    playCelebrationFanfare,
  } = await import('./soundEffects');

  assert.equal(AMBIENT_MODE_OPTIONS.length, 4);
  assert.equal(getAmbientSoundMode(), 'nature');

  setAmbientSoundMode('water');
  assert.equal(getAmbientSoundMode(), 'water');
  assert.equal(isAmbientActive(), true);

  setAmbientSoundMode('birds');
  assert.equal(getAmbientSoundMode(), 'birds');
  assert.equal(isAmbientActive(), true);

  setAmbientSoundMode('off');
  assert.equal(isAmbientActive(), false);

  setAmbientSoundMode('nature');
  setSoundEnabled(true);
  assert.equal(isSoundEnabled(), true);
  assert.equal(isAmbientActive(), true);
  assert.equal(toggleSoundEnabled(), false);
  assert.equal(isSoundEnabled(), false);
  assert.equal(isAmbientActive(), false);
  assert.equal(toggleSoundEnabled(), true);

  assert.doesNotThrow(() => {
    unlockAndSyncAmbient();
    playSectionCompleteTinh();
    playFinalPartCompleteTinh();
    playWaterDrop();
    playJourneyStart();
    playSlideSwipe();
    playQuizSelect();
    playQuizCorrect();
    playQuizWrong();
    playModalPop();
    playCelebrationFanfare();
  });
});

test('evaluateSwipeGesture recognizes left/right swipes and ignores vertical or tiny drags', async () => {
  const { evaluateSwipeGesture } = await import('./swipeGestures');

  assert.equal(
    evaluateSwipeGesture({ deltaX: -84, deltaY: 12, durationMs: 220 }),
    'left'
  );
  assert.equal(
    evaluateSwipeGesture({ deltaX: 72, deltaY: -10, durationMs: 260 }),
    'right'
  );
  // Quick flick
  assert.equal(
    evaluateSwipeGesture({ deltaX: -34, deltaY: 4, durationMs: 140 }),
    'left'
  );
  // Vertical scroll should never trigger horizontal swipe
  assert.equal(
    evaluateSwipeGesture({ deltaX: -65, deltaY: 90, durationMs: 200 }),
    null
  );
  // Slow tiny nudge ignored
  assert.equal(
    evaluateSwipeGesture({ deltaX: -20, deltaY: 2, durationMs: 450 }),
    null
  );
});

test('resolveFieldJournalSwipeAction navigates smoothly between slides, sections, and stage completion', async () => {
  const { resolveFieldJournalSwipeAction } = await import('./swipeGestures');
  const sections = ['ALL', 'boi-canh', 'chuan-bi', 'hanh-dong', 'thanh-qua'] as const;

  // Slide-to-slide inside ALL when not at edge
  assert.deepEqual(
    resolveFieldJournalSwipeAction({
      direction: 'left',
      selectedCategory: 'ALL',
      activeSlideIndex: 1,
      slideCount: 4,
      wasAtStartEdge: false,
      wasAtEndEdge: false,
      availableSections: sections,
    }),
    { type: 'slide', targetSlideIndex: 2 }
  );

  // Overswipe left at end of ALL triggers completion transition
  assert.deepEqual(
    resolveFieldJournalSwipeAction({
      direction: 'left',
      selectedCategory: 'ALL',
      activeSlideIndex: 3,
      slideCount: 4,
      wasAtStartEdge: false,
      wasAtEndEdge: true,
      availableSections: sections,
    }),
    { type: 'complete-stage' }
  );

  // Swipe left from single-item section transitions cleanly to next section
  assert.deepEqual(
    resolveFieldJournalSwipeAction({
      direction: 'left',
      selectedCategory: 'boi-canh',
      activeSlideIndex: 0,
      slideCount: 1,
      wasAtStartEdge: true,
      wasAtEndEdge: true,
      availableSections: sections,
    }),
    { type: 'section', targetSection: 'chuan-bi' }
  );

  // Swipe right from chuan-bi returns to boi-canh
  assert.deepEqual(
    resolveFieldJournalSwipeAction({
      direction: 'right',
      selectedCategory: 'chuan-bi',
      activeSlideIndex: 0,
      slideCount: 1,
      wasAtStartEdge: true,
      wasAtEndEdge: true,
      availableSections: sections,
    }),
    { type: 'section', targetSection: 'boi-canh' }
  );

  // Swipe left at end of final section (thanh-qua) completes stage
  assert.deepEqual(
    resolveFieldJournalSwipeAction({
      direction: 'left',
      selectedCategory: 'thanh-qua',
      activeSlideIndex: 0,
      slideCount: 1,
      wasAtStartEdge: true,
      wasAtEndEdge: true,
      availableSections: sections,
    }),
    { type: 'complete-stage' }
  );
});
