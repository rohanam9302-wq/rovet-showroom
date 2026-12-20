const cutoutCache = new Map<string, string>();
const pendingCache = new Map<string, Promise<string>>();

export function getCachedCutout(src: string): string | undefined {
  return cutoutCache.get(src);
}

/**
 * Strips solid pitch-black studio backdrop connected to the image edges
 * using a fast BFS flood-fill so matte-black leather uppers remain 100% intact
 * while sneakers float cleanly with transparent alpha over holographic rings.
 */
export function getTransparentCutout(src: string): Promise<string> {
  if (cutoutCache.has(src)) {
    return Promise.resolve(cutoutCache.get(src)!);
  }
  if (pendingCache.has(src)) {
    return pendingCache.get(src)!;
  }

  const promise = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const maxDim = 960;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        // Seed only dark outer edge pixels
        const isOuterBg = (idx: number) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          // Pure black background + faint dark studio compression noise
          return r <= 12 && g <= 12 && b <= 12;
        };

        for (let x = 0; x < w; x++) {
          const top = x;
          if (!visited[top] && isOuterBg(top)) {
            visited[top] = 1;
            queue[tail++] = top;
          }
          const bot = (h - 1) * w + x;
          if (!visited[bot] && isOuterBg(bot)) {
            visited[bot] = 1;
            queue[tail++] = bot;
          }
        }
        for (let y = 1; y < h - 1; y++) {
          const left = y * w;
          if (!visited[left] && isOuterBg(left)) {
            visited[left] = 1;
            queue[tail++] = left;
          }
          const right = y * w + (w - 1);
          if (!visited[right] && isOuterBg(right)) {
            visited[right] = 1;
            queue[tail++] = right;
          }
        }

        while (head < tail) {
          const curr = queue[head++];
          const cx = curr % w;
          const cy = (curr - cx) / w;
          data[curr * 4 + 3] = 0;

          if (cx > 0) {
            const n = curr - 1;
            if (!visited[n] && isOuterBg(n)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
          if (cx < w - 1) {
            const n = curr + 1;
            if (!visited[n] && isOuterBg(n)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
          if (cy > 0) {
            const n = curr - w;
            if (!visited[n] && isOuterBg(n)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
          if (cy < h - 1) {
            const n = curr + w;
            if (!visited[n] && isOuterBg(n)) {
              visited[n] = 1;
              queue[tail++] = n;
            }
          }
        }

        // Soft 1-2px feather on boundary pixels adjacent to transparent backdrop
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = y * w + x;
            if (visited[idx]) continue;
            if (
              visited[idx - 1] ||
              visited[idx + 1] ||
              visited[idx - w] ||
              visited[idx + w]
            ) {
              const p = idx * 4;
              const maxC = Math.max(data[p], data[p + 1], data[p + 2]);
              if (maxC < 26) {
                data[p + 3] = Math.round((maxC / 26) * 255);
              }
            }
          }
        }

        // Remap crimson/red sneaker accents to electric sapphire blue while leaving
        // black leather, titanium grey, and off-white soles 100% untouched.
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] === 0) continue;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxGB = g > b ? g : b;
          const redness = r - maxGB;
          if (redness > 10) {
            // Smooth factor so subtle studio red rim-bounce turns sleek sapphire seamlessly
            const strength = Math.min(1, (redness - 10) / 36);
            const targetR = Math.round(maxGB * 0.65 + redness * 0.08);
            const targetG = Math.round(maxGB * 0.85 + redness * 0.44);
            const targetB = Math.min(255, Math.round(maxGB * 0.9 + redness * 1.18));
            data[i] = Math.round(r * (1 - strength) + targetR * strength);
            data[i + 1] = Math.round(g * (1 - strength) + targetG * strength);
            data[i + 2] = Math.round(b * (1 - strength) + targetB * strength);
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const result = canvas.toDataURL('image/png');
        cutoutCache.set(src, result);
        resolve(result);
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });

  pendingCache.set(src, promise);
  return promise;
}
