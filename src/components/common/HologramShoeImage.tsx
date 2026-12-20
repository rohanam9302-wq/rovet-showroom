import React, { useEffect, useState } from 'react';
import { getCachedCutout, getTransparentCutout } from '../../utils/transparentCutout';

interface HologramShoeImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  draggable?: boolean;
}

/**
 * Displays a studio sneaker image with pitch-black outer background automatically
 * stripped to crisp transparent alpha so it floats cleanly over cobalt rings & particles.
 */
export const HologramShoeImage: React.FC<HologramShoeImageProps> = ({
  src,
  alt,
  className = '',
  style,
  draggable = false,
}) => {
  const [cutoutSrc, setCutoutSrc] = useState<string | null>(() => getCachedCutout(src) ?? null);

  useEffect(() => {
    const cached = getCachedCutout(src);
    if (cached) {
      setCutoutSrc(cached);
      return;
    }
    let active = true;
    getTransparentCutout(src).then((processed) => {
      if (active) setCutoutSrc(processed);
    });
    return () => {
      active = false;
    };
  }, [src]);

  const resolvedSrc = getCachedCutout(src) ?? cutoutSrc;

  return (
    <img
      src={resolvedSrc ?? src}
      alt={alt}
      draggable={draggable}
      style={style}
      className={`select-none object-contain transition-opacity duration-200 ${
        resolvedSrc ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  );
};
