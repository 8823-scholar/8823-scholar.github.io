"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

interface PersonalImage {
  filename: string;
  path: string;
  dateTaken: string;
}

interface PhotoSliderProps {
  images: PersonalImage[];
}

const REPEAT_COUNT = 5;
const MIDDLE_SET = Math.floor(REPEAT_COUNT / 2);
const DRAG_THRESHOLD_PX = 5;

export default function PhotoSlider({ images }: PhotoSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const metricsRef = useRef({ setWidth: 0, stepWidth: 316 });
  const dragRef = useRef({
    active: false,
    captured: false,
    pointerId: -1,
    lastX: 0,
    lastTime: 0,
    totalMove: 0,
    velocity: 0,
  });
  const suppressClickRef = useRef(false);
  const animRafRef = useRef<number | null>(null);
  const remainingDeltaRef = useRef(0);

  const stopAnimation = useCallback(() => {
    if (animRafRef.current !== null) {
      cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }
    remainingDeltaRef.current = 0;
  }, []);

  const measureMetrics = useCallback(() => {
    const container = scrollRef.current;
    if (!container || images.length === 0) return;
    const items = container.querySelectorAll<HTMLElement>("[data-slide-item]");
    if (items.length <= images.length) return;
    const setWidth = items[images.length].offsetLeft - items[0].offsetLeft;
    const stepWidth =
      items.length > 1
        ? items[1].offsetLeft - items[0].offsetLeft
        : setWidth;
    if (setWidth > 0) {
      metricsRef.current = { setWidth, stepWidth };
    }
  }, [images.length]);

  // 端に達しないよう中央セット付近へ無瞬断で位置を補正する
  const normalizeScroll = useCallback(() => {
    const container = scrollRef.current;
    const { setWidth } = metricsRef.current;
    if (!container || setWidth <= 0) return;

    const minBound = setWidth * (MIDDLE_SET - 0.5);
    const maxBound = setWidth * (MIDDLE_SET + 0.5);
    let current = container.scrollLeft;

    if (current < minBound) {
      while (current < minBound) current += setWidth;
      container.scrollLeft = current;
    } else if (current > maxBound) {
      while (current > maxBound) current -= setWidth;
      container.scrollLeft = current;
    }
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || images.length === 0) return;

    measureMetrics();
    if (metricsRef.current.setWidth > 0) {
      container.scrollLeft = metricsRef.current.setWidth * MIDDLE_SET;
    }

    const handleScroll = () => {
      normalizeScroll();
    };

    const handleResize = () => {
      const prevSetWidth = metricsRef.current.setWidth;
      const ratio =
        prevSetWidth > 0
          ? (container.scrollLeft % prevSetWidth) / prevSetWidth
          : 0;
      measureMetrics();
      if (metricsRef.current.setWidth > 0) {
        container.scrollLeft =
          metricsRef.current.setWidth * (MIDDLE_SET + ratio);
      }
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
      stopAnimation();
    };
  }, [images.length, measureMetrics, normalizeScroll, stopAnimation]);

  // 境界をまたいでも途切れない rAF ベースのスムーズスクロール（ボタン連打対応）
  const scrollByStep = useCallback(
    (direction: -1 | 1) => {
      const container = scrollRef.current;
      if (!container) return;
      measureMetrics();
      const delta = direction * metricsRef.current.stepWidth;
      remainingDeltaRef.current += delta;

      if (animRafRef.current !== null) return;

      let lastTime = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(now - lastTime, 32);
        lastTime = now;
        const remaining = remainingDeltaRef.current;
        if (Math.abs(remaining) < 0.5) {
          container.scrollLeft += remaining;
          normalizeScroll();
          remainingDeltaRef.current = 0;
          animRafRef.current = null;
          return;
        }
        // フレームレートに依存しない滑らかな減衰
        const factor = 1 - Math.pow(0.001, dt / 320);
        const step = remaining * factor;
        container.scrollLeft += step;
        normalizeScroll();
        remainingDeltaRef.current -= step;
        animRafRef.current = requestAnimationFrame(tick);
      };

      animRafRef.current = requestAnimationFrame(tick);
    },
    [measureMetrics, normalizeScroll]
  );

  // マウスドラッグ後の慣性スクロール
  const startMomentum = useCallback(
    (initialVelocity: number) => {
      const container = scrollRef.current;
      if (!container) return;
      stopAnimation();

      let velocity = initialVelocity;
      let lastTime = performance.now();

      const tick = (now: number) => {
        const dt = Math.min(now - lastTime, 32);
        lastTime = now;
        container.scrollLeft -= velocity * dt;
        normalizeScroll();
        velocity *= Math.pow(0.95, dt / 16);

        if (Math.abs(velocity) < 0.04) {
          animRafRef.current = null;
          return;
        }
        animRafRef.current = requestAnimationFrame(tick);
      };

      animRafRef.current = requestAnimationFrame(tick);
    },
    [normalizeScroll, stopAnimation]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // タッチ操作はネイティブの慣性スクロールに任せる
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    stopAnimation();

    dragRef.current = {
      active: true,
      captured: false,
      pointerId: e.pointerId,
      lastX: e.clientX,
      lastTime: performance.now(),
      totalMove: 0,
      velocity: 0,
    };
    suppressClickRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    const container = scrollRef.current;
    if (!container) return;

    const now = performance.now();
    const dx = e.clientX - drag.lastX;
    const dt = Math.max(now - drag.lastTime, 1);

    drag.totalMove += Math.abs(dx);
    if (!drag.captured && drag.totalMove >= DRAG_THRESHOLD_PX) {
      drag.captured = true;
      suppressClickRef.current = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    if (!drag.captured) return;

    container.scrollLeft -= dx;
    normalizeScroll();

    const instantVelocity = dx / dt;
    drag.velocity = drag.velocity * 0.6 + instantVelocity * 0.4;
    drag.lastX = e.clientX;
    drag.lastTime = now;
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const wasCaptured = drag.captured;
    drag.active = false;
    drag.captured = false;
    setIsDragging(false);
    if (wasCaptured && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (suppressClickRef.current) {
      setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }

    const elapsed = performance.now() - drag.lastTime;
    if (wasCaptured && elapsed < 80 && Math.abs(drag.velocity) > 0.15) {
      startMomentum(drag.velocity);
    }
  };

  // モーダル表示中のキーボード操作と背景スクロール抑止
  useEffect(() => {
    if (selectedIndex === null || images.length === 0) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, images.length]);

  if (images.length === 0) return null;

  const repeatedImages = Array.from({ length: REPEAT_COUNT }, (_, setIdx) =>
    images.map((image, origIdx) => ({ image, origIdx, setIdx }))
  ).flat();

  const currentModalImage =
    selectedIndex !== null ? images[selectedIndex] : null;

  return (
    <>
      <div className="relative w-full bg-[#f8f9fa] pb-8 group">
        {/* 左ボタン */}
        <button
          type="button"
          aria-label="前の写真へ"
          onClick={() => scrollByStep(-1)}
          className="hidden sm:flex items-center justify-center absolute left-4 top-[calc(50%-16px)] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#333] shadow-md border border-gray-200 transition-all opacity-80 group-hover:opacity-100 cursor-pointer"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* 右ボタン */}
        <button
          type="button"
          aria-label="次の写真へ"
          onClick={() => scrollByStep(1)}
          className="hidden sm:flex items-center justify-center absolute right-4 top-[calc(50%-16px)] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#333] shadow-md border border-gray-200 transition-all opacity-80 group-hover:opacity-100 cursor-pointer"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        <div
          ref={scrollRef}
          onWheel={stopAnimation}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          className={`flex gap-4 overflow-x-scroll scrollbar-hide px-4 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{
            WebkitOverflowScrolling: "touch",
            touchAction: "pan-x pan-y",
          }}
        >
          {repeatedImages.map(({ image, origIdx, setIdx }) => (
            <div
              key={`${image.filename}-${setIdx}-${origIdx}`}
              data-slide-item=""
              className="flex-shrink-0 relative w-[260px] h-[174px] sm:w-[300px] sm:h-[200px] hover:opacity-95 transition-opacity"
              onClick={() => {
                if (suppressClickRef.current) {
                  suppressClickRef.current = false;
                  return;
                }
                setSelectedIndex(origIdx);
              }}
            >
              <Image
                src={image.path}
                alt={`Personal photo ${origIdx + 1}`}
                fill
                draggable={false}
                className="object-cover rounded-lg pointer-events-none"
                sizes="(max-width: 640px) 260px, 300px"
                quality={75}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 画像拡大モーダル */}
      {currentModalImage && selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          {images.length > 1 && (
            <button
              type="button"
              aria-label="前の写真"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(
                  (selectedIndex - 1 + images.length) % images.length
                );
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          <div className="relative max-w-[88vw] max-h-[85vh] w-full h-full pointer-events-none">
            <Image
              src={currentModalImage.path}
              alt={`Personal photo ${selectedIndex + 1}`}
              fill
              className="object-contain"
              sizes="88vw"
              quality={90}
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              aria-label="次の写真"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % images.length);
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}

          <button
            type="button"
            aria-label="閉じる"
            className="absolute top-4 right-4 text-white text-4xl leading-none w-10 h-10 flex items-center justify-center hover:opacity-70 transition-opacity cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(null);
            }}
          >
            ×
          </button>

          {images.length > 1 && (
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/80 text-sm">
              {selectedIndex + 1} / {images.length}
            </div>
          )}
        </div>
      )}

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
