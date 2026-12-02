import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Compass, Sparkles } from 'lucide-react';
import type { Article } from '../types/journey';
import { playWaterDrop } from '../utils/soundEffects';
import { PartTransitionModal } from './PartTransitionModal';

interface ArticleReaderProps {
  article: Article;
  nextArticle: Article | null;
  totalParts: number;
  onBackToLibrary: () => void;
  onNextArticle: () => void;
  onCompleteStage: () => void;
}

export function ArticleReader({
  article,
  nextArticle,
  totalParts,
  onBackToLibrary,
  onNextArticle,
  onCompleteStage,
}: ArticleReaderProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [isTransitionModalOpen, setIsTransitionModalOpen] = useState(false);

  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const sentinelArmedRef = useRef<boolean>(false);
  const lastScrollYRef = useRef<number>(0);

  const isFinalPart = !nextArticle;

  // Reset reader & modal state whenever switching to a different part
  useEffect(() => {
    setImageFailed(false);
    setIsTransitionModalOpen(false);
    sentinelArmedRef.current = false;
    lastScrollYRef.current = window.scrollY;
  }, [article.id]);

  // Trigger centered modal when user reaches end of part; re-arm every time they scroll back up to review
  useEffect(() => {
    const sentinelEl = sentinelRef.current;
    if (!sentinelEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (!entry.isIntersecting) {
          // User is above the bottom sentinel (initial load or scrolled back up to review) -> arm trigger
          sentinelArmedRef.current = true;
          return;
        }

        // Sentinel is visible in viewport
        if (sentinelArmedRef.current) {
          sentinelArmedRef.current = false;
          setIsTransitionModalOpen(true);
        }
      },
      {
        root: null,
        threshold: 0.2,
      }
    );

    observer.observe(sentinelEl);

    // Secondary scroll listener so even slight scroll-up + scroll-down near bottom re-arms smoothly
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < lastScrollYRef.current - 70) {
        sentinelArmedRef.current = true;
      }
      lastScrollYRef.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [article.id]);

  const handleReview = useCallback(() => {
    setIsTransitionModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
    lastScrollYRef.current = 0;
    sentinelArmedRef.current = true;
  }, []);

  const handleNext = useCallback(() => {
    setIsTransitionModalOpen(false);
    if (isFinalPart) {
      onCompleteStage();
    } else {
      onNextArticle();
    }
  }, [isFinalPart, onCompleteStage, onNextArticle]);

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-10 pb-safe">
      {/* Top Return Navigation */}
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#B9E5F5] pb-4">
        <button
          type="button"
          onClick={() => {
            playWaterDrop();
            onBackToLibrary();
          }}
          className="min-h-[44px] inline-flex items-center gap-2 rounded-full border border-[#B9E5F5] bg-white px-4 py-2 text-xs font-medium text-[#173B52] transition-colors hover:border-[#91D5ED] hover:bg-[#DDF3FC]"
        >
          <ArrowLeft className="h-4 w-4 text-[#173B52]" aria-hidden="true" />
          <span>Quay lại danh sách</span>
        </button>

        <span className="font-mono-tabular text-xs font-semibold text-[#557386]">
          Phần {String(article.partNumber).padStart(2, '0')} /{' '}
          {String(totalParts).padStart(2, '0')} · {article.readTimeMinutes} phút đọc
        </span>
      </div>

      {/* Editorial Header */}
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-wide text-[#557386]">
          Phần {String(article.partNumber).padStart(2, '0')} · {article.topicTitle} · Tỉnh Quảng Ninh
        </p>
        <h1
          className="font-display text-2xl font-semibold leading-tight text-[#173B52] sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          {article.title}
        </h1>
        <p className="text-base leading-relaxed text-[#557386] sm:text-lg">
          {article.subtitle}
        </p>
      </header>

      {/* Figure Illustration */}
      <figure className="mt-7">
        <div className="overflow-hidden rounded-3xl border border-[#B9E5F5]/80 bg-white p-2 shadow-[0_12px_36px_-14px_rgba(23,59,82,0.1)]">
          {!imageFailed ? (
            <img
              src={article.imageUrl}
              alt={article.imageCaption}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="aspect-[16/10] w-full rounded-2xl object-cover"
            />
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center rounded-2xl bg-[#DDF3FC] p-6 text-center text-sm text-[#557386]">
              {article.title}
            </div>
          )}
        </div>
        <figcaption className="mt-2.5 text-xs italic text-[#557386]">
          Hình minh họa — {article.imageCaption}
        </figcaption>
      </figure>

      {/* Article Body */}
      <div className="mt-8 space-y-8 border-t border-[#B9E5F5] pt-8">
        {article.sections.map((section, secIdx) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#173B52] sm:text-2xl">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, pIdx) => (
              <p
                key={`${secIdx}-${pIdx}`}
                className={`text-[15px] leading-[1.85] text-[#173B52] sm:text-base ${
                  secIdx === 0 && pIdx === 0
                    ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-4xl first-letter:font-semibold first-letter:text-[#173B52]'
                    : ''
                }`}
              >
                {paragraph}
              </p>
            ))}

            {section.highlight && (
              <blockquote className="my-6 rounded-3xl border border-[#B9E5F5] bg-gradient-to-r from-[#DDF3FC]/70 via-white to-[#D7F4EA]/70 px-5 py-6 text-center font-display text-lg italic leading-relaxed text-[#173B52] sm:text-xl">
                “{section.highlight}”
              </blockquote>
            )}
          </section>
        ))}
      </div>

      {/* References */}
      {article.references.length > 0 && (
        <aside className="mt-10 rounded-3xl border border-[#B9E5F5] bg-white p-5 sm:p-6">
          <h3 className="text-xs font-semibold tracking-wide text-[#557386]">
            Nguồn tham khảo & cơ sở khoa học
          </h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[#557386] sm:text-sm">
            {article.references.map((ref) => (
              <li key={ref}>{ref}</li>
            ))}
          </ul>
        </aside>
      )}

      {/* End-of-Part Action Card + Intersection Sentinel */}
      <div className="mt-10 rounded-3xl border border-[#91D5ED]/70 bg-gradient-to-br from-[#DDF3FC]/80 via-white to-[#D7F4EA]/80 p-6 text-center shadow-xs sm:p-8">
        <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#557386] uppercase">
          Kết thúc Phần {String(article.partNumber).padStart(2, '0')} /{' '}
          {String(totalParts).padStart(2, '0')}
        </p>
        <p className="mt-2 font-display text-lg font-semibold text-[#173B52] sm:text-xl">
          {isFinalPart
            ? 'Cảm ơn mọi người đã khám phá trọn vẹn 5 phần tri thức!'
            : `Tiếp theo: Phần ${String(nextArticle.partNumber).padStart(2, '0')} · ${nextArticle.topicTitle}`}
        </p>
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setIsTransitionModalOpen(true)}
            className="liquid-glass-cta min-h-[54px] w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-bold tracking-wide text-[#173B52] transition-all active:scale-[0.98]"
          >
            {isFinalPart ? (
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isFinalPart ? 'QUAY VỀ DASHBOARD' : 'KHÁM PHÁ PHẦN TIẾP THEO'}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom scroll sentinel that automatically pops up the centered modal */}
      <div ref={sentinelRef} className="h-6 w-full" aria-hidden="true" />

      <PartTransitionModal
        isOpen={isTransitionModalOpen}
        eyebrow={
          isFinalPart
            ? `Hoàn thành 0${totalParts} / 0${totalParts} phần · Quảng Ninh`
            : `Hoàn thành Phần 0${article.partNumber} / 0${totalParts}`
        }
        title={
          isFinalPart
            ? 'Cảm ơn mọi người đã khám phá!'
            : `Đã khám phá xong Phần 0${article.partNumber}`
        }
        message={
          isFinalPart
            ? 'Bạn đã hoàn thành cả 5 phần tri thức về môi trường và nguồn nước tỉnh Quảng Ninh. Bấm nút bên dưới để quay về Dashboard tổng kết hành trình nhé!'
            : `Tiếp theo là Phần 0${nextArticle.partNumber}: ${nextArticle.topicTitle}. Bạn muốn xem lại phần này hay khám phá phần tiếp theo?`
        }
        nextLabel={
          isFinalPart ? 'QUAY VỀ DASHBOARD' : 'KHÁM PHÁ PHẦN TIẾP THEO'
        }
        reviewLabel="Xem lại"
        isFinalPart={isFinalPart}
        onReview={handleReview}
        onNext={handleNext}
      />
    </article>
  );
}
