import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, ContactShadows } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { SneakerGLBModel } from './SneakerGLBModel';
import { HologramPlatform } from './HologramPlatform';
import { RedParticles } from './RedParticles';

export type CameraPreset = 'hero' | 'side' | 'rear' | 'top' | 'sole';

interface SneakerStageCanvasProps {
  upperTint?: string;
  soleTint?: string;
  accentColor?: string;
  cameraPreset?: CameraPreset;
  autoRotate?: boolean;
  interactive?: boolean;
  showPlatform?: boolean;
  showParticles?: boolean;
  fallbackImage?: string;
  className?: string;
}

const PRESET_POSITIONS: Record<CameraPreset, [number, number, number]> = {
  hero: [2.85, 1.05, 4.05],
  side: [0, 0.32, 4.65],
  rear: [-3.7, 1.0, -2.85],
  top: [0.25, 4.5, 2.0],
  sole: [2.1, -0.72, 3.65],
};

const CameraRig: React.FC<{
  preset: CameraPreset;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}> = ({ preset, controlsRef }) => {
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(...PRESET_POSITIONS[preset]));
  const isTransitioning = useRef(false);

  useEffect(() => {
    desiredPos.current.set(...PRESET_POSITIONS[preset]);
    isTransitioning.current = true;
  }, [preset]);

  useFrame((_, delta) => {
    if (!isTransitioning.current) return;
    camera.position.lerp(desiredPos.current, Math.min(1, delta * 3.8));
    if (controlsRef.current) {
      controlsRef.current.target.lerp(new THREE.Vector3(0, 0, 0), Math.min(1, delta * 4));
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(desiredPos.current) < 0.04) {
      isTransitioning.current = false;
    }
  });

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cancel = () => {
      isTransitioning.current = false;
    };
    controls.addEventListener('start', cancel);
    return () => {
      controls.removeEventListener('start', cancel);
    };
  }, [controlsRef]);

  return null;
};

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const StudioFallback: React.FC<{ image?: string }> = ({ image = '/images/sneaker-nike.jpg' }) => (
  <div className="relative flex h-full w-full items-center justify-center">
    <div className="relative flex h-[78%] w-[78%] items-center justify-center">
      <div className="absolute h-64 w-64 rounded-full bg-[#1E78FF]/20 blur-[90px]" />
      <img
        src={image}
        alt="ROVET Sneaker"
        className="relative z-10 max-h-full max-w-full object-contain animate-float-slow select-none"
      />
    </div>
  </div>
);

export const SneakerStageCanvas: React.FC<SneakerStageCanvasProps> = ({
  upperTint = '#1E1E22',
  soleTint = '#1E78FF',
  accentColor = '#1E78FF',
  cameraPreset = 'hero',
  autoRotate = true,
  interactive = true,
  showPlatform = true,
  showParticles = true,
  fallbackImage = '/images/sneaker-nike.jpg',
  className = '',
}) => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <div className={`relative h-full w-full ${className}`}>
      <WebGLErrorBoundary fallback={<StudioFallback image={fallbackImage} />}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: PRESET_POSITIONS[cameraPreset], fov: 36, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.18,
          }}
        >
          {/* Ambient studio base */}
          <ambientLight intensity={0.42} color="#F4F1ED" />

          {/* Hero ivory key light for genuine leather & knit surface relief */}
          <directionalLight
            position={[5, 6, 4]}
            intensity={2.4}
            color="#F4F1ED"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />

          {/* Signature cobalt holographic rim light */}
          <spotLight
            position={[-5, 3, -4]}
            angle={0.55}
            penumbra={0.85}
            intensity={45}
            color={accentColor}
          />

          {/* Secondary deep blue side sculpt light */}
          <pointLight position={[3.5, 0.2, -3]} intensity={14} distance={12} color="#0B3FA8" />

          {/* Holographic underglow bounce rising from scanning platform */}
          <pointLight position={[0, -0.95, 0]} intensity={12} distance={5.5} color={accentColor} />

          {/* Offline procedural studio softbox reflections (zero external HDR fetches!) */}
          <Environment resolution={256} frames={1} environmentIntensity={0.9}>
            <Lightformer
              form="rect"
              intensity={2.6}
              color="#F4F1ED"
              scale={[10, 2.5, 1]}
              position={[0, 6, 2]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={3.5}
              color={accentColor}
              scale={6}
              position={[0, -4, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#F4F1ED"
              scale={[2.5, 8, 1]}
              position={[7, 1, 2]}
              rotation={[0, -Math.PI / 2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={3.2}
              color="#1E78FF"
              scale={[2.5, 6, 1]}
              position={[-6, 1.5, -2]}
              rotation={[0, Math.PI / 2, 0]}
            />
          </Environment>

          <Suspense fallback={null}>
            <SneakerGLBModel
              upperTint={upperTint}
              soleTint={soleTint}
              autoRotate={autoRotate}
              mouseParallax={interactive}
              positionY={0.14}
            />
          </Suspense>

          {showPlatform && <HologramPlatform yOffset={-1.18} accentColor={accentColor} />}

          {showParticles && <RedParticles count={140} spread={7.5} height={5.6} />}

          <ContactShadows
            position={[0, -1.16, 0]}
            opacity={0.62}
            scale={7}
            blur={2.4}
            far={3.5}
            color="#000000"
          />

          <CameraRig preset={cameraPreset} controlsRef={controlsRef} />

          {interactive && (
            <OrbitControls
              ref={controlsRef}
              enablePan={false}
              enableZoom={true}
              minDistance={2.8}
              maxDistance={8.5}
              minPolarAngle={0.25}
              maxPolarAngle={Math.PI * 0.57}
              enableDamping
              dampingFactor={0.05}
              rotateSpeed={0.68}
            />
          )}
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};
