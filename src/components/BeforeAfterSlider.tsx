"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
}

/**
 * 리모델링 · 재생 건축의 변화를 직관적으로 비교할 수 있는 Before/After 슬라이더
 * clip-path 방식을 사용해 드래그 시에도 이미지 비율 왜곡 없이 픽셀 정합을 유지합니다.
 */
export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
  beforeLabel = "BEFORE · 기존 공간 (RE)",
  afterLabel = "AFTER · 리프의 해법 (AF)",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, Math.round(next * 10) / 10)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[4/3] w-full overflow-hidden border border-[#DDD6C9] bg-[#E6E0D4] select-none touch-none cursor-ew-resize"
      >
        {/* Base Layer: AFTER */}
        <Image
          src={afterImage}
          alt={afterAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover pointer-events-none"
          priority={false}
        />

        {/* Top Clipped Layer: BEFORE */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeImage}
            alt={beforeAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
            priority={false}
          />
        </div>

        {/* Labels */}
        <div className="pointer-events-none absolute top-4 left-4 bg-[#1C1B18]/80 px-3 py-1.5 text-[11px] tracking-[0.14em] text-[#F7F4EE] backdrop-blur-sm">
          {beforeLabel}
        </div>
        <div className="pointer-events-none absolute top-4 right-4 bg-[#F7F4EE]/92 px-3 py-1.5 text-[11px] tracking-[0.14em] text-[#1C1B18] border border-[#DDD6C9] backdrop-blur-sm">
          {afterLabel}
        </div>

        {/* Divider Line & Architectural Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-[#F7F4EE] shadow-[0_0_8px_rgba(0,0,0,0.35)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#DDD6C9] bg-[#F7F4EE] text-[#1C1B18] shadow-md">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Accessible Range Control & Quick Presets */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#5C574F]">
        <div className="flex items-center gap-3 flex-1 min-w-[220px]">
          <button
            type="button"
            onClick={() => setPosition(90)}
            className="border border-[#DDD6C9] bg-[#F7F4EE] px-2.5 py-1 text-[11px] tracking-[0.08em] hover:border-[#8B6B4E] hover:text-[#1C1B18] transition-colors"
          >
            기존 보기
          </button>
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(position)}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="리모델링 전후 비교 슬라이더"
            className="h-1 flex-1 cursor-pointer accent-[#8B6B4E]"
          />
          <button
            type="button"
            onClick={() => setPosition(10)}
            className="border border-[#DDD6C9] bg-[#F7F4EE] px-2.5 py-1 text-[11px] tracking-[0.08em] hover:border-[#8B6B4E] hover:text-[#1C1B18] transition-colors"
          >
            완공 보기
          </button>
        </div>
        <span className="text-[11px] text-[#8E877D]">
          좌우로 드래그하여 리모델링 전후 변화를 비교해 보세요
        </span>
      </div>
    </div>
  );
}
