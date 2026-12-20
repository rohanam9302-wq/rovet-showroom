import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HologramPlatformProps {
  scale?: number;
  yOffset?: number;
  showScannerBeam?: boolean;
  accentColor?: string;
}

export const HologramPlatform: React.FC<HologramPlatformProps> = ({
  scale = 1,
  yOffset = -1.15,
  showScannerBeam = true,
  accentColor = '#1E78FF',
}) => {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const arcGroupRef = useRef<THREE.Group>(null);
  const scanRingRef = useRef<THREE.Mesh>(null);
  const ticksRef = useRef<THREE.Group>(null);

  // Subtle vertical holographic gradient beam shader (fades smoothly to 0 at top)
  const beamMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color(accentColor) },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          float verticalFade = pow(1.0 - vUv.y, 2.4);
          float scan = 0.72 + 0.28 * sin(vUv.y * 28.0 - uTime * 2.4);
          float alpha = verticalFade * 0.14 * scan;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
  }, [accentColor]);

  // Soft radial floor reflection glow texture
  const glowTexture = useMemo(() => {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.05,
      size / 2,
      size / 2,
      size * 0.5
    );
    grad.addColorStop(0, 'rgba(30, 120, 255, 0.36)');
    grad.addColorStop(0.35, 'rgba(11, 63, 168, 0.16)');
    grad.addColorStop(0.7, 'rgba(9, 9, 9, 0.02)');
    grad.addColorStop(1, 'rgba(9, 9, 9, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const tickAngles = useMemo(() => Array.from({ length: 36 }, (_, i) => (i * Math.PI * 2) / 36), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    beamMaterial.uniforms.uTime.value = t;
    beamMaterial.uniforms.uColor.value.set(accentColor);

    if (outerRingRef.current) outerRingRef.current.rotation.z += delta * 0.14;
    if (innerRingRef.current) innerRingRef.current.rotation.z -= delta * 0.22;
    if (arcGroupRef.current) arcGroupRef.current.rotation.y += delta * 0.18;
    if (ticksRef.current) ticksRef.current.rotation.y -= delta * 0.08;

    if (scanRingRef.current && showScannerBeam) {
      const cycle = (Math.sin(t * 0.95) + 1) * 0.5;
      scanRingRef.current.position.y = 0.22 + cycle * 1.9;
      const mat = scanRingRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.12 + Math.sin(cycle * Math.PI) * 0.38;
    }
  });

  return (
    <group position={[0, yOffset, 0]} scale={scale}>
      {/* Floor radial cobalt glow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]}>
        <planeGeometry args={[8.5, 8.5]} />
        <meshBasicMaterial
          map={glowTexture}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Brushed obsidian circular plinth */}
      <mesh position={[0, -0.09, 0]} receiveShadow>
        <cylinderGeometry args={[2.35, 2.55, 0.12, 72]} />
        <meshStandardMaterial
          color="#0d0d0f"
          metalness={0.85}
          roughness={0.28}
        />
      </mesh>

      {/* Subtle recessed inner mirror pad */}
      <mesh position={[0, -0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.9, 64]} />
        <meshStandardMaterial
          color="#090909"
          metalness={0.92}
          roughness={0.18}
        />
      </mesh>

      {/* Crisp primary cobalt core ring */}
      <mesh ref={innerRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[1.55, 1.59, 96]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={0.78}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Outer precision ring */}
      <mesh ref={outerRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
        <ringGeometry args={[2.18, 2.21, 96]} />
        <meshBasicMaterial
          color="#F4F1ED"
          transparent
          opacity={0.24}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Deep outer ambient ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]}>
        <ringGeometry args={[2.75, 2.775, 96]} />
        <meshBasicMaterial
          color="#0B3FA8"
          transparent
          opacity={0.42}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Segmented holographic arcs */}
      <group ref={arcGroupRef} position={[0, 0.015, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.82, 1.88, 64, 1, 0, Math.PI * 0.45]} />
          <meshBasicMaterial
            color={accentColor}
            transparent
            opacity={0.85}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, Math.PI]}>
          <ringGeometry args={[1.82, 1.88, 64, 1, 0, Math.PI * 0.45]} />
          <meshBasicMaterial
            color={accentColor}
            transparent
            opacity={0.85}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Radial scanner calibration tick marks */}
      <group ref={ticksRef} position={[0, 0.01, 0]}>
        {tickAngles.map((angle, idx) => {
          const isMajor = idx % 3 === 0;
          const radius = 2.02;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
              rotation={[0, -angle, 0]}
            >
              <boxGeometry args={[isMajor ? 0.14 : 0.06, 0.006, isMajor ? 0.022 : 0.012]} />
              <meshBasicMaterial
                color={isMajor ? accentColor : '#F4F1ED'}
                transparent
                opacity={isMajor ? 0.85 : 0.25}
              />
            </mesh>
          );
        })}
      </group>

      {/* Volumetric upward holographic light cylinder */}
      {showScannerBeam && (
        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[1.95, 1.56, 2.3, 64, 1, true]} />
          <primitive object={beamMaterial} attach="material" />
        </mesh>
      )}

      {/* Vertical sweeping scanning laser ring */}
      {showScannerBeam && (
        <mesh ref={scanRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.9, 0]}>
          <ringGeometry args={[1.55, 1.585, 80]} />
          <meshBasicMaterial
            color={accentColor}
            transparent
            opacity={0.4}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
};
