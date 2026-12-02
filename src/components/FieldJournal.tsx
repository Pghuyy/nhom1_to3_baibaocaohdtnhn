import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Maximize2,
  MoveRight,
  Pause,
  Play,
} from 'lucide-react';
import type { MediaCategory, MediaItem } from '../types/journey';
import { PROJECT_CONTENT } from '../data/journeyData';
import {
  MEDIA_CATEGORY_LABELS,
  MEDIA_CATEGORY_SHORT,
} from '../data/mediaData';
import { MediaViewer } from './MediaViewer';
import { PartTransitionModal } from './PartTransitionModal';
import {
  playSectionCompleteTinh,
  playSlideSwipe,
  playWaterDrop,
} from '../utils/soundEffects';
import {
  evaluateSwipeGesture,
  getAdjacentJournalSection,
  JOURNAL_SECTION_ORDER,
  type JournalSectionFilter,
  resolveFieldJournalSwipeAction,
} from '../utils/swipeGestures';

interface FieldJournalProps {
  items: MediaItem[];
  isSupabaseReady: boolean;
  onCompleteStage: () => void;
}

interface TouchTracker {
  active: boolean;
  startX: number;
  startY: number;
  startTime: number;
  startScrollLeft: number;
  wasAtStartEdge: boolean;
  wasAtEndEdge: boolean;
}

export function FieldJournal({
  items,
  isSupabaseReady: _isSupabaseReady,
  onCompleteStage,
}: FieldJournalProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<JournalSectionFilter>('ALL');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [reachedLastSlide, setReachedLastSlide] = useState(false);
  const [showEndModal, setShowEndModal] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [brokenImageIds, setBrokenImageIds] = useState<Record<string, boolean>>({});
  const [edgePullX, setEdgePullX] = useState(0);
  const [edgePreviewText, setEdgePreviewText] = useState<string | null>(null);

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const endModalArmedRef = useRef<boolean>(true);
  const prevSlideIndexRef = useRef<number>(0);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const galleryTouchRef = useRef<TouchTracker>({
    active: false,
    startX: 0,
    startY: 0,
    startTime: 0,
    startScrollLeft: 0,
    wasAtStartEdge: true,
    wasAtEndEdge: false,
  });
  const sectionTouchRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startTime: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    startTime: 0,
  });
  const transitionTouchRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startTime: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    startTime: 0,
  });

  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    scrollLeft: number;
    hasDragged: boolean;
  }>({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    hasDragged: false,
  });

  const publishedItems = useMemo(
    () =>
      [...items]
        .filter((item) => item.isPublished)
        .sort((a, b) => a.order - b.order),
    [items]
  );

  const availableSections = useMemo<JournalSectionFilter[]>(() => {
    const present = new Set(publishedItems.map((item) => item.category));
    return JOURNAL_SECTION_ORDER.filter(
      (sec) => sec === 'ALL' || present.has(sec)
    );
  }, [publishedItems]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'ALL') return publishedItems;
    return publishedItems.filter((item) => item.category === selectedCategory);
  }, [publishedItems, selectedCategory]);

  // Reset scroll & active index when switching category filter
  useEffect(() => {
    setActiveSlideIndex(0);
    prevSlideIndexRef.current = 0;
    setEdgePullX(0);
    setEdgePreviewText(null);
    setReachedLastSlide(
      selectedCategory === 'ALL'
        ? filteredItems.length <= 1
        : selectedCategory === availableSections[availableSections.length - 1]
    );
    setShowEndModal(false);
    endModalArmedRef.current = filteredItems.length > 1;
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ left: 0, behavior: 'instant' });
    }
  }, [selectedCategory, filteredItems.length, availableSections]);

  const scrollToSlide = (targetIdx: number) => {
    const container = scrollerRef.current;
    const targetEl = slideRefs.current[targetIdx];
    if (!container || !targetEl) return;

    const targetLeft =
      targetEl.offsetLeft - (container.clientWidth - targetEl.offsetWidth) / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
    setActiveSlideIndex(targetIdx);
    prevSlideIndexRef.current = targetIdx;
    playSlideSwipe();
  };

  const switchSection = (nextSection: JournalSectionFilter) => {
    if (nextSection === selectedCategory) return;
    playSlideSwipe();
    setSelectedCategory(nextSection);
  };

  const formatSectionLabel = (section: JournalSectionFilter): string =>
    section === 'ALL' ? 'Tất cả' : MEDIA_CATEGORY_SHORT[section];

  // Track which slide is centered during horizontal swipe / trackpad scroll
  const handleScroll = () => {
    const container = scrollerRef.current;
    if (!container || filteredItems.length === 0) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(elCenter - containerCenter);
      if (dist < closestDistance) {
        closestDistance = dist;
        closestIndex = idx;
      }
    });

    if (closestIndex !== prevSlideIndexRef.current) {
      prevSlideIndexRef.current = closestIndex;
      playSlideSwipe();
    }
    setActiveSlideIndex(closestIndex);

    const nearScrollEnd =
      container.scrollLeft + container.clientWidth >= container.scrollWidth - 40;
    if (closestIndex >= filteredItems.length - 1 || nearScrollEnd) {
      setReachedLastSlide(true);
      if (
        endModalArmedRef.current &&
        filteredItems.length > 1 &&
        selectedCategory === 'ALL'
      ) {
        endModalArmedRef.current = false;
        setShowEndModal(true);
      }
    } else {
      endModalArmedRef.current = true;
    }
  };

  // Touch swipe handlers for natural slide & section navigation
  const handleGalleryTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement;
    if (target.closest('video')) return;

    const container = scrollerRef.current;
    const touch = e.touches[0];
    if (!container || !touch) return;

    const atStart = container.scrollLeft <= 12;
    const atEnd =
      container.scrollLeft + container.clientWidth >= container.scrollWidth - 12;

    galleryTouchRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      startTime: Date.now(),
      startScrollLeft: container.scrollLeft,
      wasAtStartEdge: atStart,
      wasAtEndEdge: atEnd,
    };
  };

  const handleGalleryTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const tracker = galleryTouchRef.current;
    const touch = e.touches[0];
    if (!tracker.active || !touch) return;

    const deltaX = touch.clientX - tracker.startX;
    const deltaY = touch.clientY - tracker.startY;
    if (Math.abs(deltaY) > Math.abs(deltaX) * 0.9) {
      if (edgePullX !== 0) {
        setEdgePullX(0);
        setEdgePreviewText(null);
      }
      return;
    }

    if (tracker.wasAtEndEdge && deltaX < -10) {
      const clamped = Math.max(-42, Math.round(deltaX * 0.35));
      setEdgePullX(clamped);
      const nextSec =
        selectedCategory === 'ALL'
          ? null
          : getAdjacentJournalSection(selectedCategory, 'next', availableSections);
      setEdgePreviewText(
        nextSec
          ? `Vuốt tiếp sang mục ${formatSectionLabel(nextSec)} →`
          : 'Vuốt tiếp để chuyển sang Chương 03 →'
      );
    } else if (tracker.wasAtStartEdge && deltaX > 10) {
      const prevSec = getAdjacentJournalSection(
        selectedCategory,
        'prev',
        availableSections
      );
      if (prevSec) {
        const clamped = Math.min(42, Math.round(deltaX * 0.35));
        setEdgePullX(clamped);
        setEdgePreviewText(`← Vuốt quay lại mục ${formatSectionLabel(prevSec)}`);
      }
    } else if (edgePullX !== 0) {
      setEdgePullX(0);
      setEdgePreviewText(null);
    }
  };

  const handleGalleryTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const tracker = galleryTouchRef.current;
    if (!tracker.active) return;
    tracker.active = false;
    setEdgePullX(0);
    setEdgePreviewText(null);

    const touch = e.changedTouches[0];
    const container = scrollerRef.current;
    if (!touch || !container) return;

    const deltaX = touch.clientX - tracker.startX;
    const deltaY = touch.clientY - tracker.startY;
    const durationMs = Date.now() - tracker.startTime;

    const direction = evaluateSwipeGesture({ deltaX, deltaY, durationMs });
    if (!direction) return;

    const outcome = resolveFieldJournalSwipeAction({
      direction,
      selectedCategory,
      activeSlideIndex,
      slideCount: filteredItems.length,
      wasAtStartEdge: tracker.wasAtStartEdge,
      wasAtEndEdge: tracker.wasAtEndEdge,
      availableSections,
    });

    if (outcome.type === 'section') {
      switchSection(outcome.targetSection);
      return;
    }

    if (outcome.type === 'complete-stage') {
      setReachedLastSlide(true);
      setShowEndModal(true);
      return;
    }

    if (outcome.type === 'slide') {
      const movedNative =
        Math.abs(container.scrollLeft - tracker.startScrollLeft) >= 36;
      if (!movedNative) {
        scrollToSlide(outcome.targetSlideIndex);
      }
    }
  };

  // Touch swipe directly on the Section Tabs bar to switch between sections
  const handleSectionBarTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    if (!touch) return;
    sectionTouchRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      startTime: Date.now(),
    };
  };

  const handleSectionBarTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const tracker = sectionTouchRef.current;
    if (!tracker.active) return;
    tracker.active = false;

    const touch = e.changedTouches[0];
    if (!touch) return;

    const direction = evaluateSwipeGesture({
      deltaX: touch.clientX - tracker.startX,
      deltaY: touch.clientY - tracker.startY,
      durationMs: Date.now() - tracker.startTime,
    });
    if (!direction) return;

    const target = getAdjacentJournalSection(
      selectedCategory,
      direction === 'left' ? 'next' : 'prev',
      availableSections
    );
    if (target) {
      switchSection(target);
    }
  };

  // Touch swipe on the End-of-Journal transition block supplements the Continue button
  const handleTransitionTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    if (!touch) return;
    transitionTouchRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      startTime: Date.now(),
    };
  };

  const handleTransitionTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const tracker = transitionTouchRef.current;
    if (!tracker.active) return;
    tracker.active = false;

    const touch = e.changedTouches[0];
    if (!touch) return;

    const direction = evaluateSwipeGesture({
      deltaX: touch.clientX - tracker.startX,
      deltaY: touch.clientY - tracker.startY,
      durationMs: Date.now() - tracker.startTime,
    });

    if (direction === 'left') {
      playSectionCompleteTinh();
      onCompleteStage();
    } else if (direction === 'right') {
      playSlideSwipe();
      scrollToSlide(Math.max(0, filteredItems.length - 1));
    }
  };

  // Desktop mouse drag-to-scroll support
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const target = e.target as HTMLElement;
    if (target.closest('button, video, a, input')) return;

    const container = scrollerRef.current;
    if (!container) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      scrollLeft: container.scrollLeft,
      hasDragged: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const container = scrollerRef.current;
    if (!drag.isDown || !container) return;
    const deltaX = e.clientX - drag.startX;
    if (Math.abs(deltaX) > 6) {
      drag.hasDragged = true;
    }
    container.scrollLeft = drag.scrollLeft - deltaX;
  };

  const handlePointerUp = () => {
    dragStateRef.current.isDown = false;
    window.setTimeout(() => {
      dragStateRef.current.hasDragged = false;
    }, 60);
  };

  const toggleVideoPlay = (id: string) => {
    const vid = videoRefs.current[id];
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
    } else {
      vid.pause();
    }
  };

  const hasOnlySamples =
    items.length > 0 && items.every((item) => item.isSample);

  const nextSection = getAdjacentJournalSection(
    selectedCategory,
    'next',
    availableSections
  );
  const prevSection = getAdjacentJournalSection(
    selectedCategory,
    'prev',
    availableSections
  );

  return (
    <section
      aria-labelledby="journal-heading"
      className="mx-auto w-full max-w-7xl py-6 sm:py-10 pb-safe"
    >
      {/* Editorial Header */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 border-b border-[#B9E5F5] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#557386]">
              Chương 02 · Phóng sự thực địa tại tỉnh Quảng Ninh
            </p>
            <h1
              id="journal-heading"
              className="mt-1.5 font-display text-2xl font-semibold leading-tight text-[#173B52] sm:text-3xl lg:text-4xl"
            >
              Nhật ký hành trình nguồn nước Quảng Ninh
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#557386]">
              {hasOnlySamples
                ? 'Theo dấu dòng chảy từ hồ Yên Lập, các tuyến cống dốc Hòn Gai – Cẩm Phả đến rừng ngập mặn Đồng Rui và vịnh Hạ Long để nhìn rõ thực trạng, hậu quả và hành động tại chỗ.'
                : 'Những khoảnh khắc thực tế được nhóm ghi lại trực tiếp tại Quảng Ninh trong hành trình khảo sát và hành động vì nguồn nước quê hương.'}
            </p>
          </div>

          <div className="font-mono-tabular text-xs font-semibold text-[#173B52] shrink-0">
            {filteredItems.length > 0
              ? `Khoảnh khắc ${String(activeSlideIndex + 1).padStart(2, '0')} / ${String(filteredItems.length).padStart(2, '0')}`
              : '00 / 00'}
          </div>
        </div>

        {/* Category Filter Tabs (Touch-Swipeable between sections) + Swipe Hint */}
        <div
          onTouchStart={handleSectionBarTouchStart}
          onTouchEnd={handleSectionBarTouchEnd}
          className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
        >
          <div
            role="tablist"
            aria-label="Phân đoạn nhật ký hoạt động"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'ALL'}
              onClick={() => {
                playWaterDrop();
                setSelectedCategory('ALL');
              }}
              className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'ALL'
                  ? 'bg-[#91D5ED] text-[#173B52] font-semibold shadow-xs'
                  : 'bg-white border border-[#B9E5F5] text-[#557386] hover:text-[#173B52] hover:border-[#91D5ED]'
              }`}
            >
              Tất cả ({publishedItems.length})
            </button>
            {(Object.keys(MEDIA_CATEGORY_SHORT) as MediaCategory[]).map((cat) => {
              const count = publishedItems.filter(
                (item) => item.category === cat
              ).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => {
                    playWaterDrop();
                    setSelectedCategory(cat);
                  }}
                  className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-[#91D5ED] text-[#173B52] font-semibold shadow-xs'
                      : 'bg-white border border-[#B9E5F5] text-[#557386] hover:text-[#173B52] hover:border-[#91D5ED]'
                  }`}
                >
                  {MEDIA_CATEGORY_SHORT[cat]} ({count})
                </button>
              );
            })}
          </div>

          {/* Swipe Guidance Hint */}
          <div className="inline-flex items-center gap-2 self-start rounded-full bg-[#DDF3FC]/80 px-3.5 py-2 text-xs font-medium text-[#173B52] lg:self-auto">
            <span>
              {selectedCategory === 'ALL'
                ? 'Vuốt ngang để xem từng khoảnh khắc hoặc chuyển mục.'
                : nextSection
                  ? `Vuốt tiếp sang ${formatSectionLabel(nextSection)} hoặc chạm thẻ.`
                  : 'Vuốt tiếp để hoàn thành Nhật ký.'}
            </span>
            <MoveRight
              className="h-4 w-4 shrink-0 text-[#173B52] animate-swipe-nudge"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Horizontal Swipe Gallery */}
      {filteredItems.length === 0 ? (
        <div className="mx-auto mt-8 max-w-3xl px-4 sm:px-6">
          <div className="rounded-3xl border border-[#B9E5F5] bg-white p-8 text-center">
            <p className="text-sm font-medium text-[#173B52]">
              Chưa có tư liệu công khai nào trong phân đoạn này.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className="mt-4 min-h-[44px] rounded-full bg-[#DDF3FC] px-5 py-2.5 text-xs font-semibold text-[#173B52] hover:bg-[#B9E5F5]"
            >
              Xem tất cả khoảnh khắc
            </button>
          </div>
        </div>
      ) : (
        <div className="relative mt-6">
          {edgePreviewText && (
            <div
              role="status"
              aria-live="polite"
              className="pointer-events-none mx-auto mb-2 flex w-fit items-center rounded-full border border-[#91D5ED] bg-[#DDF3FC]/95 px-4 py-1.5 text-xs font-semibold text-[#173B52] shadow-xs"
            >
              {edgePreviewText}
            </div>
          )}

          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            onTouchStart={handleGalleryTouchStart}
            onTouchMove={handleGalleryTouchMove}
            onTouchEnd={handleGalleryTouchEnd}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            style={{
              transform:
                edgePullX !== 0 ? `translate3d(${edgePullX}px, 0, 0)` : undefined,
              transition: edgePullX === 0 ? 'transform 220ms ease-out' : 'none',
            }}
            aria-label="Dòng ảnh và video nhật ký vuốt ngang"
            className="gallery-scroll flex w-full cursor-grab active:cursor-grabbing gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 lg:px-10 pb-5"
          >
            {filteredItems.map((item, idx) => {
              const isPlaying = playingVideoId === item.id;
              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  className="snap-center shrink-0 w-[86vw] sm:w-[76vw] md:w-[660px] lg:w-[760px] flex flex-col justify-between rounded-3xl border border-[#B9E5F5]/80 bg-white p-3.5 sm:p-5 shadow-[0_12px_36px_-14px_rgba(23,59,82,0.12)] transition-transform duration-300"
                >
                  {/* Large Media Container */}
                  <div className="relative overflow-hidden rounded-2xl bg-[#102A3C]/5">
                    <div className="relative aspect-[16/10] w-full">
                      {item.type === 'video' ? (
                        <video
                          ref={(el) => {
                            videoRefs.current[item.id] = el;
                          }}
                          src={item.url}
                          controls
                          playsInline
                          preload="metadata"
                          onPlay={() => setPlayingVideoId(item.id)}
                          onPause={() =>
                            setPlayingVideoId((prev) =>
                              prev === item.id ? null : prev
                            )
                          }
                          className="h-full w-full bg-[#102A3C] object-contain"
                        />
                      ) : !brokenImageIds[item.id] && item.url ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (!dragStateRef.current.hasDragged) {
                              setViewerIndex(idx);
                            }
                          }}
                          aria-label={`Xem toàn màn hình: ${item.title}`}
                          className="group relative block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173B52]"
                        >
                          <img
                            src={item.url}
                            alt={item.caption || item.title}
                            referrerPolicy="no-referrer"
                            loading={idx <= 1 ? 'eager' : 'lazy'}
                            draggable={false}
                            onError={() =>
                              setBrokenImageIds((prev) => ({
                                ...prev,
                                [item.id]: true,
                              }))
                            }
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </button>
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-[#EAF6FC] p-6 text-center">
                          <p className="text-sm font-medium text-[#173B52]">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs text-[#557386]">
                            Chưa tải được hình ảnh. Vui lòng kiểm tra kết nối mạng hoặc đường dẫn lưu trữ.
                          </p>
                        </div>
                      )}

                      {/* Fullscreen expand button */}
                      <button
                        type="button"
                        onClick={() => setViewerIndex(idx)}
                        aria-label={`Mở toàn màn hình ${item.title}`}
                        className="liquid-glass absolute right-3 top-3 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-[#173B52] transition-colors hover:bg-white"
                      >
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Caption, Sequence & Video Play/Pause Control */}
                  <div className="mt-4 space-y-2 px-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#557386]">
                        <span className="font-mono-tabular font-semibold text-[#173B52]">
                          {String(idx + 1).padStart(2, '0')} /{' '}
                          {String(filteredItems.length).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#173B52]">
                          {MEDIA_CATEGORY_LABELS[item.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.capturedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                      </div>

                      {item.type === 'video' && (
                        <button
                          type="button"
                          onClick={() => toggleVideoPlay(item.id)}
                          className="min-h-[44px] inline-flex items-center gap-1.5 rounded-full border border-[#B9E5F5] bg-[#DDF3FC] px-4 py-2 text-xs font-semibold text-[#173B52] hover:bg-[#B9E5F5]"
                        >
                          {isPlaying ? (
                            <>
                              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Tạm dừng</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Phát video</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <h2 className="font-display text-lg font-semibold text-[#173B52] sm:text-xl">
                      {item.title}
                    </h2>

                    <p className="text-sm leading-relaxed text-[#557386] sm:text-[15px]">
                      {item.caption}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Slide Position Dots + Subtle Section Quick-Switch */}
          <div className="mx-auto mt-2 flex max-w-xl items-center justify-center gap-3 px-4">
            {prevSection && (
              <button
                type="button"
                onClick={() => switchSection(prevSection)}
                aria-label={`Quay lại mục ${formatSectionLabel(prevSection)}`}
                className="min-h-[40px] rounded-full px-2.5 text-xs font-medium text-[#557386] transition-colors hover:bg-[#DDF3FC]/70 hover:text-[#173B52]"
              >
                ‹ {formatSectionLabel(prevSection)}
              </button>
            )}

            <div className="flex items-center justify-center gap-1">
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Chuyển tới khoảnh khắc ${idx + 1}: ${item.title}`}
                  aria-current={idx === activeSlideIndex ? 'true' : undefined}
                  className="flex min-h-[36px] min-w-[20px] items-center justify-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173B52]"
                >
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeSlideIndex
                        ? 'w-7 bg-[#173B52]'
                        : 'w-2 bg-[#B9E5F5]'
                    }`}
                  />
                </button>
              ))}
            </div>

            {nextSection && (
              <button
                type="button"
                onClick={() => switchSection(nextSection)}
                aria-label={`Chuyển sang mục ${formatSectionLabel(nextSection)}`}
                className="min-h-[40px] rounded-full px-2.5 text-xs font-medium text-[#557386] transition-colors hover:bg-[#DDF3FC]/70 hover:text-[#173B52]"
              >
                {formatSectionLabel(nextSection)} ›
              </button>
            )}
          </div>
        </div>
      )}

      {/* Independent Transition Screen — Swipe Left or Tap Continue */}
      {reachedLastSlide && filteredItems.length > 0 && (
        <div
          onTouchStart={handleTransitionTouchStart}
          onTouchEnd={handleTransitionTouchEnd}
          className="mx-auto mt-8 max-w-4xl px-4 sm:px-6"
        >
          <div className="liquid-glass rounded-3xl bg-gradient-to-br from-[#DDF3FC]/85 via-[#FFFFFF]/90 to-[#D7F4EA]/85 p-7 sm:p-12 text-center">
            <p className="font-mono-tabular text-xs font-semibold tracking-wide text-[#557386]">
              ĐÃ XEM HẾT NHẬT KÝ HOẠT ĐỘNG
            </p>
            <blockquote
              className="mx-auto mt-4 max-w-2xl font-display text-2xl font-semibold leading-relaxed text-[#173B52] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              “{PROJECT_CONTENT.journalTransitionQuote}”
            </blockquote>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#557386]">
              {PROJECT_CONTENT.journalTransitionSubnote}
            </p>

            <div className="mt-8 flex flex-col items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playSectionCompleteTinh();
                  onCompleteStage();
                }}
                className="liquid-glass-cta min-h-[56px] w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full px-9 py-4 text-sm font-semibold tracking-wide text-[#173B52] transition-all active:scale-[0.98]"
              >
                <span>{PROJECT_CONTENT.journalTransitionCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <span className="text-xs text-[#557386]">
                Hoặc vuốt sang trái để tiếp tục ngay
              </span>
            </div>
          </div>
        </div>
      )}

      {viewerIndex !== null && filteredItems.length > 0 && (
        <MediaViewer
          items={filteredItems}
          activeIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
          onChangeIndex={(nextIdx) => setViewerIndex(nextIdx)}
        />
      )}

      <PartTransitionModal
        isOpen={showEndModal}
        eyebrow="Chương 02 · Hoàn thành Nhật ký thực tế"
        title="Bạn đã xem hết các khoảnh khắc!"
        message={PROJECT_CONTENT.journalTransitionQuote}
        nextLabel={PROJECT_CONTENT.journalTransitionCta}
        reviewLabel="Xem lại"
        onReview={() => {
          setShowEndModal(false);
          setActiveSlideIndex(0);
          prevSlideIndexRef.current = 0;
          setReachedLastSlide(filteredItems.length <= 1);
          endModalArmedRef.current = filteredItems.length > 1;
          if (scrollerRef.current) {
            scrollerRef.current.scrollTo({ left: 0, behavior: 'instant' });
          }
          playSlideSwipe();
        }}
        onNext={() => {
          setShowEndModal(false);
          onCompleteStage();
        }}
      />
    </section>
  );
}
