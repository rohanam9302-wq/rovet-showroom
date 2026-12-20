import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RedParticlesProps {
  count?: number;
  spread?: number;
  height?: number;
}

export const RedParticles: React.FC<RedParticlesProps> = ({
  count = 130,
  spread = 7,
  height = 5.5,
}) => {
  const pointsRef = useRef<THREE.Points>(null);

  const particleTexture = useMemo(() => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.28, 'rgba(255,255,255,0.65)');
    grad.addColorStop(0.65, 'rgba(30, 120, 255,0.18)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const { positions, colors, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const spd = new Float32Array(count);

    const cobalt = new THREE.Color('#1E78FF');
    const deepRed = new THREE.Color('#0B3FA8');
    const ivory = new THREE.Color('#F4F1ED');

    for (let i = 0; i < count; i++) {
      const r = 1.2 + Math.random() * (spread * 0.55);
      const angle = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = -1.6 + Math.random() * height;
      pos[i * 3 + 2] = Math.sin(angle) * r;

      const pick = Math.random();
      const chosen = pick < 0.65 ? cobalt : pick < 0.88 ? deepRed : ivory;
      col[i * 3] = chosen.r;
      col[i * 3 + 1] = chosen.g;
      col[i * 3 + 2] = chosen.b;

      spd[i] = 0.14 + Math.random() * 0.34;
    }

    return { positions: pos, colors: col, speeds: spd };
  }, [count, spread, height]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const geom = pointsRef.current.geometry;
    const posAttr = geom.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * delta;
      arr[i * 3] += Math.sin(t * 0.5 + i * 0.7) * 0.0012;
      if (arr[i * 3 + 1] > height - 1.5) {
        arr[i * 3 + 1] = -1.5;
      }
    }
    posAttr.needsUpdate = true;
    pointsRef.current.rotation.y += delta * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        map={particleTexture}
        size={0.11}
        vertexColors
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
};
