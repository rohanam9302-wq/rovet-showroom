import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { HologramShoeImage } from '../common/HologramShoeImage';

export type StudioAngle = 'side' | 'hero' | 'flip' | 'macro' | 'elevated';

interface HoloStudioChamberProps {
  image: string;
  alt: string;
  accentHex?: string;
  angle?: StudioAngle;
  onAngleChange?: (angle: StudioAngle) => void;
  showControls?: boolean;
  className?: string;
}

const ANGLE_STATE: Record<StudioAngle, { rx: number; ry: number; zoom: number }> = {
  side: { rx: 0, ry: 0, zoom: 1 },
  hero: { rx: 8, ry: -18, zoom: 1.04 },
  flip: { rx: 4, ry: 180, zoom: 1 },
  macro: { rx: 6, ry: -10, zoom: 1.28 },
  elevated: { rx: 22, ry: -12, zoom: 0.96 },
};

export const HoloStudioChamber: React.FC<HoloStudioChamberProps> = ({
  image,
  alt,
  accentHex = '#1E78FF',
  angle = 'hero',
  showControls = true,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  const [rotX, setRotX] = useState(ANGLE_STATE[angle].rx);
  const [rotY, setRotY] = useState(ANGLE_STATE[angle].ry);
  const [zoom, setZoom] = useState(ANGLE_STATE[angle].zoom);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    setRotX(ANGLE_STATE[angle].rx);
    setRotY(ANGLE_STATE[angle].ry);
    setZoom(ANGLE_STATE[angle].zoom);
  }, [angle]);

  const handlePointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    setIsDragging(true);
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    setRotY((prev) => prev + dx * 0.65);
    setRotX((prev) => Math.max(-28, Math.min(28, prev - dy * 0.4)));
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((z) => Math.max(0.75, Math.min(1.65, z - e.deltaY * 0.0008)));
  };

  const resetView = () => {
    setRotX(ANGLE_STATE.hero.rx);
    setRotY(ANGLE_STATE.hero.ry);
    setZoom(1);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDoubleClick={resetView}
      onWheel={handleWheel}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden select-none touch-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      } ${className}`}
      style={{ perspective: '1300px' }}
    >
      {/* Ambient cobalt holographic aura */}
      <div
        className="pointer-events-none absolute h-[65%] w-[65%] rounded-full blur-[110px] opacity-35"
        style={{ backgroundColor: accentHex }}
      />

      {/* Sweeping vertical holographic scanline */}
      <div className="pointer-events-none absolute inset-x-[12%] top-0 h-[120px] bg-gradient-to-b from-transparent via-[#1E78FF]/18 to-transparent animate-scan-sweep" />

      {/* Concentric circular holographic scanning platform beneath sneaker */}
      <div
        className="pointer-events-none absolute bottom-[12%] left-1/2 -translate-x-1/2 w-[78%] max-w-[520px] h-[150px]"
        style={{ transform: 'translateX(-50%) rotateX(72deg)' }}
      >
        <div
          className="absolute inset-0 rounded-full border border-[#1E78FF]/55 animate-pulse-ring"
          style={{
            boxShadow: `0 0 38px ${accentHex}40, inset 0 0 34px ${accentHex}28`,
          }}
        />
        <div className="absolute inset-[11%] rounded-full border border-dashed border-[#F4F1ED]/25 animate-spin-slow" />
        <div className="absolute inset-[24%] rounded-full border border-[#0B3FA8]/70" />
        <div
          className="absolute inset-[34%] rounded-full blur-md opacity-60"
          style={{
            background: `radial-gradient(circle, ${accentHex}66 0%, transparent 72%)`,
          }}
        />
      </div>

      {/* Interactive floating sneaker plane */}
      <div
        className="relative z-10 flex h-[78%] w-[86%] items-center justify-center will-change-transform"
        style={{
          transformStyle: 'preserve-3d',
          transition: isDragging ? 'none' : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${zoom})`,
        }}
      >
        <div className={isDragging ? '' : 'animate-float-slow'} style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <HologramShoeImage
            src={image}
            alt={alt}
            className="max-h-[92%] max-w-[92%] drop-shadow-[0_32px_45px_rgba(0,0,0,0.9)]"
            style={{
              filter: `drop-shadow(0 0 28px ${accentHex}30)`,
              backfaceVisibility: 'visible',
            }}
          />
        </div>
      </div>

      {/* Mirror contact shadow */}
      <div
        className="pointer-events-none absolute bottom-[17%] left-1/2 -translate-x-1/2 h-6 w-[44%] rounded-full bg-black/90 blur-xl"
      />

      {/* Minimal zoom / reset HUD */}
      {showControls && (
        <div
          className="absolute bottom-5 right-5 z-20 flex items-center gap-1.5 rounded-full border border-[#F4F1ED]/15 bg-[#090909]/80 p-1 backdrop-blur-md"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, z - 0.15))}
            aria-label="Zoom out"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#999999] transition hover:bg-[#1E78FF]/20 hover:text-[#F4F1ED]"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.65, z + 0.15))}
            aria-label="Zoom in"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#999999] transition hover:bg-[#1E78FF]/20 hover:text-[#F4F1ED]"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={resetView}
            aria-label="Reset view"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#999999] transition hover:bg-[#1E78FF]/20 hover:text-[#F4F1ED]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
