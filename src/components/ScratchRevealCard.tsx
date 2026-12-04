import { RotateCcw, Sparkles } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { WEDDING } from '../data/wedding';

export function ScratchRevealCard() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const hasScratchedRef = useRef(false);
  const lastCheckTimeRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);

  const drawMetallicFoil = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      ctx.globalCompositeOperation = 'source-over';

      // Rich brushed champagne gold gradient
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#C59E51');
      grad.addColorStop(0.24, '#E8D299');
      grad.addColorStop(0.48, '#B88D3E');
      grad.addColorStop(0.76, '#ECD8A3');
      grad.addColorStop(1, '#A77C31');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Fine diagonal brushed foil luster lines
      ctx.strokeStyle = 'rgba(255, 253, 249, 0.16)';
      ctx.lineWidth = 1;
      for (let i = -height; i < width + height; i += 12) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + height * 0.62, height);
        ctx.stroke();
      }

      // Subtle botanical laurel arcs on left & right edges
      ctx.strokeStyle = 'rgba(92, 63, 18, 0.24)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(38, height / 2, 54, -0.75, 0.75);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(width - 38, height / 2, 54, Math.PI - 0.75, Math.PI + 0.75);
      ctx.stroke();

      // Archival embossed inner border
      ctx.strokeStyle = 'rgba(94, 66, 20, 0.36)';
      ctx.lineWidth = 1.25;
      ctx.strokeRect(12, 12, width - 24, height - 24);
      ctx.strokeStyle = 'rgba(255, 250, 238, 0.35)';
      ctx.lineWidth = 0.8;
      ctx.strokeRect(16, 16, width - 32, height - 32);

      // Corner accent dots
      ctx.fillStyle = 'rgba(255, 250, 238, 0.7)';
      const corners: [number, number][] = [
        [24, 24],
        [width - 24, 24],
        [24, height - 24],
        [width - 24, height - 24],
      ];
      for (const [cx, cy] of corners) {
        ctx.beginPath();
        ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Embossed Christian cross motif above title
      const cx = width / 2;
      const cy = height / 2;
      ctx.strokeStyle = 'rgba(72, 48, 12, 0.6)';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 54);
      ctx.lineTo(cx, cy - 26);
      ctx.moveTo(cx - 10, cy - 44);
      ctx.lineTo(cx + 10, cy - 44);
      ctx.stroke();

      // Letterpress headline on foil
      ctx.fillStyle = '#3F2A0B';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('SCRATCH TO REVEAL', cx, cy + 4);

      ctx.fillStyle = 'rgba(63, 42, 11, 0.82)';
      ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('OUR BLESSED WEDDING DATE', cx, cy + 31);
    },
    [],
  );

  const initializeCanvas = useCallback(
    (forceFresh = false) => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      if (isRevealed && !forceFresh) return;

      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.round(rect.width * dpr);
      const nextHeight = Math.round(rect.height * dpr);

      if (
        !forceFresh &&
        canvas.width === nextWidth &&
        canvas.height === nextHeight
      ) {
        return;
      }

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      let snapshot: HTMLCanvasElement | null = null;
      if (
        !forceFresh &&
        hasScratchedRef.current &&
        canvas.width > 0 &&
        canvas.height > 0
      ) {
        snapshot = document.createElement('canvas');
        snapshot.width = canvas.width;
        snapshot.height = canvas.height;
        const snapCtx = snapshot.getContext('2d');
        if (snapCtx) {
          snapCtx.drawImage(canvas, 0, 0);
        }
      }

      canvas.width = nextWidth;
      canvas.height = nextHeight;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (snapshot) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(snapshot, 0, 0, rect.width, rect.height);
      } else {
        drawMetallicFoil(ctx, rect.width, rect.height);
      }
    },
    [drawMetallicFoil, isRevealed],
  );

  useEffect(() => {
    initializeCanvas(true);

    const observer = new ResizeObserver(() => {
      initializeCanvas(false);
    });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, [initializeCanvas]);

  const measureClearedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0 || canvas.height === 0) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    let sampled = 0;
    const stride = 20;

    for (let i = 3; i < data.length; i += 4 * stride) {
      sampled++;
      if (data[i] < 128) cleared++;
    }

    const ratio = sampled > 0 ? cleared / sampled : 0;
    const pct = Math.min(100, Math.round((ratio / 0.42) * 100));
    setScratchPercent(pct);

    if (ratio >= 0.42) {
      setIsRevealed(true);
      setScratchPercent(100);
    }
  }, []);

  const eraseAt = useCallback(
    (clientX: number, clientY: number) => {
      if (isRevealed) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      hasScratchedRef.current = true;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = 44;

      ctx.beginPath();
      if (lastPointRef.current) {
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
        ctx.lineTo(x, y);
      } else {
        ctx.moveTo(x, y);
        ctx.lineTo(x + 0.1, y + 0.1);
      }
      ctx.stroke();

      lastPointRef.current = { x, y };

      const now = Date.now();
      if (now - lastCheckTimeRef.current > 110) {
        lastCheckTimeRef.current = now;
        measureClearedRatio();
      }
    },
    [isRevealed, measureClearedRatio],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed) return;
    isDrawingRef.current = true;
    lastPointRef.current = null;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }
    eraseAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isRevealed) return;
    eraseAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (!isRevealed) {
      measureClearedRatio();
    }
  };

  const handleReset = () => {
    setIsRevealed(false);
    setScratchPercent(0);
    hasScratchedRef.current = false;
    lastPointRef.current = null;
    window.requestAnimationFrame(() => {
      initializeCanvas(true);
    });
  };

  const handleInstantReveal = () => {
    setIsRevealed(true);
    setScratchPercent(100);
  };

  return (
    <div className="mx-auto w-full max-w-[540px]">
      {/* Metallic outer gilt frame */}
      <div className="rounded-2xl bg-gradient-to-br from-[#D7B874] via-[#F2E2BA] to-[#B48A3E] p-2.5 shadow-[0_22px_50px_rgba(94,66,20,0.16)]">
        <div
          ref={containerRef}
          className="relative flex h-[230px] w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-[#FFFDF9] px-6 text-center select-none sm:h-[256px]"
          style={{
            background:
              'radial-gradient(circle at center, #FFFDF9 0%, #F7EFE2 100%)',
          }}
        >
          {/* Dashed archival inner border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-lg border border-dashed border-[#C29B4D]/50"
          />

          {/* Revealed Wedding Date underneath foil */}
          <div className="relative z-0 flex flex-col items-center">
            <span className="mb-2 text-[11px] font-semibold tracking-[0.24em] text-[#8A6522] uppercase">
              {WEDDING.occasion}
            </span>
            <p className="font-serif text-[clamp(1.85rem,5vw,2.75rem)] font-semibold leading-tight tracking-[0.06em] text-[#241C14]">
              {WEDDING.dateUpper}
            </p>
            <p className="mt-2 font-serif text-lg italic text-[#56483A] sm:text-xl">
              {WEDDING.dayOfWeek} &middot; {WEDDING.timeDisplay} &middot;{' '}
              {WEDDING.fullVenue}
            </p>
          </div>

          {/* Interactive Metallic Gold Scratch Canvas */}
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Interactive golden scratch card covering the wedding date"
            className={`absolute inset-0 z-10 h-full w-full touch-none rounded-xl transition-opacity duration-700 ${
              isRevealed
                ? 'pointer-events-none opacity-0'
                : 'cursor-grab active:cursor-grabbing opacity-100'
            }`}
          />
        </div>
      </div>

      {/* Status readout & accessible fallback control */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
        <p
          aria-live="polite"
          className="text-sm text-[#7C6E5F]"
        >
          {isRevealed
            ? `Save the Date Revealed · ${WEDDING.dateDisplay}`
            : scratchPercent > 0
              ? `Uncovering foil · ${scratchPercent}%`
              : 'Brush gently across the gold foil to reveal the date'}
        </p>

        {!isRevealed ? (
          <button
            type="button"
            onClick={handleInstantReveal}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[#C29B4D]/55 bg-[#FFFDF9] px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#8A6522] uppercase transition-colors duration-200 hover:border-[#8A6522] hover:bg-[#F3ECE0] whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Reveal Date</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[#C29B4D]/55 bg-[#FFFDF9] px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#8A6522] uppercase transition-colors duration-200 hover:border-[#8A6522] hover:bg-[#F3ECE0] whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Scratch Again</span>
          </button>
        )}
      </div>
    </div>
  );
}
