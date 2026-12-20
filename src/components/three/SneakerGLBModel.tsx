import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface SneakerGLBModelProps {
  upperTint?: string;
  soleTint?: string;
  autoRotate?: boolean;
  scaleMultiplier?: number;
  mouseParallax?: boolean;
  floatIntensity?: number;
  positionY?: number;
}

const MODEL_PATH = '/models/sneaker.glb';

export const SneakerGLBModel: React.FC<SneakerGLBModelProps> = ({
  upperTint = '#1C1C1F',
  soleTint = '#1E78FF',
  autoRotate = true,
  scaleMultiplier = 1,
  mouseParallax = true,
  floatIntensity = 1,
  positionY = 0.08,
}) => {
  const { scene } = useGLTF(MODEL_PATH);
  const groupRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);

  // Clone scene & materials once so colorway changes never leak across instances
  const { clonedScene, normalizedScale, centerOffset } = useMemo(() => {
    const clone = scene.clone(true);
    const meshes: THREE.Mesh[] = [];

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => m.clone());
        } else if (mesh.material) {
          mesh.material = mesh.material.clone();
        }
        meshes.push(mesh);
      }
    });

    // Compute exact bounding box to center and normalize regardless of GLB units
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetSize = 3.1;
    const normScale = targetSize / maxDim;

    return {
      clonedScene: clone,
      normalizedScale: normScale,
      centerOffset: center,
    };
  }, [scene]);

  // Convert baked GLB baseColorTexture to pure monochrome luminance map so NO stray
  // blue/green/orange hues from the sample asset bleed into ROVET's black/blue palette.
  const monochromeMapCache = useMemo(() => new WeakMap<THREE.Texture, THREE.CanvasTexture>(), []);
  const alreadyMonochrome = useMemo(() => new WeakSet<THREE.Texture>(), []);

  const toMonochromeTexture = (sourceTex: THREE.Texture | null | undefined): THREE.Texture | null => {
    if (!sourceTex || !sourceTex.image) return sourceTex ?? null;
    if (alreadyMonochrome.has(sourceTex)) return sourceTex;
    if (monochromeMapCache.has(sourceTex)) return monochromeMapCache.get(sourceTex)!;

    try {
      const img = sourceTex.image as HTMLImageElement | ImageBitmap | HTMLCanvasElement;
      const w = 'width' in img ? img.width : 1024;
      const h = 'height' in img ? img.height : 1024;
      if (!w || !h) return sourceTex;

      const maxDim = 1024;
      const scale = Math.min(1, maxDim / Math.max(w, h));
      const cw = Math.max(1, Math.round(w * scale));
      const ch = Math.max(1, Math.round(h * scale));

      const canvas = document.createElement('canvas');
      canvas.width = cw;
      canvas.height = ch;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return sourceTex;

      ctx.drawImage(img as CanvasImageSource, 0, 0, cw, ch);
      const imageData = ctx.getImageData(0, 0, cw, ch);
      const d = imageData.data;

      for (let i = 0; i < d.length; i += 4) {
        // Perceptual luminance
        const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        // Slight luxury contrast boost so stitching, weave & rubber stay razor-crisp
        const contrasted = Math.max(0, Math.min(255, (lum - 110) * 1.18 + 115));
        d[i] = contrasted;
        d[i + 1] = contrasted;
        d[i + 2] = contrasted;
      }

      ctx.putImageData(imageData, 0, 0);
      const monoTex = new THREE.CanvasTexture(canvas);
      monoTex.flipY = sourceTex.flipY;
      monoTex.colorSpace = THREE.SRGBColorSpace;
      monoTex.wrapS = sourceTex.wrapS;
      monoTex.wrapT = sourceTex.wrapT;
      monoTex.needsUpdate = true;

      alreadyMonochrome.add(monoTex);
      monochromeMapCache.set(sourceTex, monoTex);
      return monoTex;
    } catch {
      return sourceTex;
    }
  };

  // Apply luxury PBR monochrome-leather + cobalt lighting response while preserving all normal/roughness/AO maps!
  useEffect(() => {
    const upperCol = new THREE.Color(upperTint);
    const accentCol = new THREE.Color(soleTint);

    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];

        mats.forEach((rawMat) => {
          const mat = rawMat as THREE.MeshStandardMaterial;
          if (!mat || !('color' in mat)) return;

          if (mat.map) {
            const mono = toMonochromeTexture(mat.map);
            if (mono) mat.map = mono;
          }

          // Blend slight silver lift so matte black leather reads clearly under dark-field lighting
          const finalTint = upperCol.clone().lerp(new THREE.Color('#D9D5D0'), 0.24);
          mat.color.copy(finalTint);
          mat.roughness = 0.42;
          mat.metalness = 0.26;
          mat.emissive = accentCol.clone().multiplyScalar(0.12);
          mat.emissiveIntensity = 0.32;
          mat.envMapIntensity = 1.55;
          mat.needsUpdate = true;
        });
      }
    });
  }, [clonedScene, upperTint, soleTint]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      // Levitation hover
      groupRef.current.position.y =
        positionY + Math.sin(t * 1.15) * 0.095 * floatIntensity;

      // Subtle mouse tracking parallax
      if (mouseParallax) {
        const targetRotX = state.pointer.y * 0.16;
        const targetRotZ = -0.08 - state.pointer.x * 0.09;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          targetRotX,
          delta * 3.5
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
          groupRef.current.rotation.z,
          targetRotZ,
          delta * 3.5
        );
      }
    }

    if (spinRef.current && autoRotate) {
      spinRef.current.rotation.y += delta * 0.34;
    }
  });

  return (
    <group ref={groupRef} position={[0, positionY, 0]}>
      <group ref={spinRef} rotation={[0.04, -0.42, 0]}>
        <group
          scale={normalizedScale * scaleMultiplier}
          position={[
            -centerOffset.x * normalizedScale * scaleMultiplier,
            -centerOffset.y * normalizedScale * scaleMultiplier,
            -centerOffset.z * normalizedScale * scaleMultiplier,
          ]}
        >
          <primitive object={clonedScene} />
        </group>
      </group>
    </group>
  );
};

useGLTF.preload(MODEL_PATH);
