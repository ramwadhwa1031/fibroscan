import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { withBase } from '@/utils/url';

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}
class WebGLErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

/**
 * Loads public/models/liver.glb when present and animates its rotation & tissue state.
 */
const GLBLiverModel: React.FC<{ url: string; progressRef: React.MutableRefObject<number>; reduced: boolean }> = ({
  url,
  progressRef,
  reduced,
}) => {
  const { scene } = useGLTF(url);
  const group = useRef<THREE.Group>(null);
  const colorHealthy = useMemo(() => new THREE.Color('#b86b52'), []);
  const colorFat = useMemo(() => new THREE.Color('#d69a58'), []);
  const colorStiff = useMemo(() => new THREE.Color('#8d9c8b'), []);

  useFrame((_, delta) => {
    const p = progressRef.current;
    if (group.current) {
      const targetY = -0.3 + p * Math.PI * 1.25;
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, reduced ? 0.14 : 0.08);
    }
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (mat?.color) {
          const target =
            p < 0.5
              ? colorHealthy.clone().lerp(colorFat, p * 2)
              : colorFat.clone().lerp(colorStiff, (p - 0.5) * 2);
          mat.color.lerp(target, Math.min(1, delta * 4));
        }
      }
    });
  });

  return (
    <group ref={group} scale={1.3}>
      <primitive object={scene} />
    </group>
  );
};

/**
 * High-resolution anatomically accurate 3D volumetric WebGL liver relief built from
 * liver-3d-plate.webp curved across a sculpted convex 3D surface, layered with:
 * - Solid depth-shaded rear silhouette shell for convincing 3D thickness while rotating
 * - Golden 3D lipid droplets inside the lobe during Fat (CAP) state
 * - Delicate pale-sage 3D collagen filament curves during Stiffness (Fibrosis) state
 * - Sleek 3D probe head pulsing expanding acoustic shear-wave torus rings into the tissue
 */
const VolumetricAnatomicalLiver: React.FC<{ progressRef: React.MutableRefObject<number>; reduced: boolean }> = ({
  progressRef,
  reduced,
}) => {
  const plateTex = useLoader(THREE.TextureLoader, withBase('/images/liver-3d-plate.webp'));
  const { size } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const isCompact = size.width < 520;
  const responsiveScale = isCompact ? 0.8 : size.width < 768 ? 0.94 : 1.06;
  const responsivePosX = isCompact ? 0.24 : 0.15;
  const frontMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const backMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const dropletGroupRef = useRef<THREE.Group>(null);
  const webGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const beamRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    plateTex.colorSpace = THREE.SRGBColorSpace;
    plateTex.anisotropy = 4;
    plateTex.needsUpdate = true;
  }, [plateTex]);

  const tintHealthy = useMemo(() => new THREE.Color('#ffffff'), []);
  const tintFat = useMemo(() => new THREE.Color('#f7d59e'), []);
  const tintStiff = useMemo(() => new THREE.Color('#b8cbb8'), []);

  // Convex pillowed 3D anatomical surface geometry (front dome + gentle organic slope)
  const frontGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(3.85, 2.75, 72, 52);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Smooth anatomical pillow thickness: fuller on the right lobe (left side of anterior view!)
      const nx = x / 1.92;
      const ny = y / 1.38;
      const lobeBias = nx < 0.08 ? 1.15 : 0.72;
      const dome = Math.max(0, 1 - nx * nx * 0.78 - ny * ny * 0.92);
      const groove = Math.exp(-Math.pow((nx - 0.14) / 0.12, 2)) * 0.12;
      const z = (Math.pow(dome, 0.72) * 0.48 * lobeBias) - groove;
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  const backGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(3.85, 2.75, 48, 36);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const nx = x / 1.92;
      const ny = y / 1.38;
      const dome = Math.max(0, 1 - nx * nx * 0.78 - ny * ny * 0.92);
      pos.setZ(i, -Math.pow(dome, 0.78) * 0.34 - 0.04);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Golden 3D lipid droplets concentrated gracefully across the right hepatic lobe
  const droplets = useMemo(() => {
    const arr: { pos: [number, number, number]; scale: number }[] = [];
    for (let i = 0; i < 34; i++) {
      const angle = i * 2.399;
      const rad = 0.12 + ((i * 31) % 100) / 135;
      const x = -0.68 + Math.cos(angle) * rad * 0.95;
      const y = 0.08 + Math.sin(angle) * rad * 0.78;
      const nx = x / 1.92;
      const ny = y / 1.38;
      const dome = Math.max(0, 1 - nx * nx * 0.78 - ny * ny * 0.92);
      const z = Math.pow(dome, 0.72) * 0.48 * 1.15 + 0.08;
      arr.push({ pos: [x, y, z], scale: 0.042 + ((i * 17) % 40) / 900 });
    }
    return arr;
  }, []);

  // Delicate curved collagen fibrosis filaments tracing the surface of the anterior lobe
  const filaments = useMemo(() => {
    const curves: THREE.TubeGeometry[] = [];
    const defs = [
      [[-1.45, 0.55], [-0.95, 0.15], [-0.35, 0.42], [0.12, 0.05]],
      [[-1.52, -0.05], [-0.9, -0.35], [-0.28, -0.02], [0.08, -0.45]],
      [[-1.25, 0.85], [-0.72, 0.48], [-0.22, 0.65], [0.05, 0.35]],
      [[-1.18, -0.52], [-0.62, -0.22], [-0.15, -0.48], [0.16, -0.18]],
      [[0.25, 0.42], [0.75, 0.18], [1.22, 0.36], [1.55, 0.08]],
      [[0.3, -0.05], [0.82, 0.08], [1.18, -0.12], [1.42, 0.18]],
    ];
    for (const pts of defs) {
      const vecs = pts.map(([x, y]) => {
        const nx = x / 1.92;
        const ny = y / 1.38;
        const lobeBias = nx < 0.08 ? 1.15 : 0.72;
        const dome = Math.max(0, 1 - nx * nx * 0.78 - ny * ny * 0.92);
        const z = Math.pow(dome, 0.72) * 0.48 * lobeBias + 0.04;
        return new THREE.Vector3(x, y, z);
      });
      curves.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(vecs), 28, 0.011, 8, false));
    }
    return curves;
  }, []);

  useFrame((state, delta) => {
    const p = progressRef.current;
    const t = state.clock.getElapsedTime();

    // Smooth cinematic 3D sway & scroll-driven rotation (stays readable & anatomically clear!)
    if (groupRef.current) {
      const targetRotY = -0.26 + p * 0.56 + (reduced ? 0 : Math.sin(t * 0.45) * 0.07);
      const targetRotX = 0.04 - p * 0.08 + (reduced ? 0 : Math.cos(t * 0.38) * 0.035);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.075);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.075);
      if (!reduced) {
        groupRef.current.position.y = Math.sin(t * 0.85) * 0.075;
      }
    }

    // Subtle tissue tint across Healthy -> Fat (CAP) -> Stiffness (Fibrosis)
    if (frontMatRef.current && backMatRef.current) {
      const target =
        p < 0.5
          ? tintHealthy.clone().lerp(tintFat, Math.max(0, (p - 0.14) * 2.2))
          : tintFat.clone().lerp(tintStiff, Math.max(0, (p - 0.52) * 2.1));
      frontMatRef.current.color.lerp(target, Math.min(1, delta * 4.5));
      backMatRef.current.color.lerp(target, Math.min(1, delta * 4.5));
      frontMatRef.current.roughness = THREE.MathUtils.lerp(0.32, 0.56, Math.max(0, (p - 0.58) * 2.2));
    }

    // CAP golden droplets peak around p = 0.50
    const fatStrength = THREE.MathUtils.clamp(1 - Math.abs(p - 0.5) / 0.27, 0, 1);
    if (dropletGroupRef.current) {
      dropletGroupRef.current.visible = fatStrength > 0.03;
      dropletGroupRef.current.children.forEach((child, idx) => {
        const mesh = child as THREE.Mesh;
        (mesh.material as THREE.MeshStandardMaterial).opacity = fatStrength * 0.92;
        if (!reduced) {
          mesh.scale.setScalar(droplets[idx].scale * (0.9 + Math.sin(t * 2.2 + idx) * 0.14));
        }
      });
    }

    // Fibrosis collagen webbing ramps p = 0.60 -> 1.0
    const fibStrength = THREE.MathUtils.clamp((p - 0.58) / 0.3, 0, 1);
    if (webGroupRef.current) {
      webGroupRef.current.visible = fibStrength > 0.03;
      webGroupRef.current.children.forEach((child) => {
        ((child as THREE.Mesh).material as THREE.MeshStandardMaterial).opacity = fibStrength * 0.88;
      });
    }

    // Expanding 3D probe acoustic shear-wave pulses travelling into right hepatic lobe
    if (!reduced && ring1Ref.current && ring2Ref.current && ring3Ref.current && beamRef.current) {
      const rings = [ring1Ref.current, ring2Ref.current, ring3Ref.current];
      rings.forEach((ring, i) => {
        const phase = (t * 0.62 + i * 0.333) % 1;
        ring.position.x = -2.02 + phase * 1.48;
        ring.scale.setScalar(0.35 + phase * 2.2);
        (ring.material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.78;
      });
      const beamPhase = (t * 0.62) % 1;
      beamRef.current.position.x = -2.0 + beamPhase * 1.4;
      (beamRef.current.material as THREE.MeshBasicMaterial).opacity = Math.sin(beamPhase * Math.PI) * 0.5;
    }
  });

  return (
    <group ref={groupRef} scale={responsiveScale} position={[responsivePosX, 0, 0]}>
      {/* Solid depth-shaded back layer for convincing 3D thickness */}
      <mesh geometry={backGeo}>
        <meshStandardMaterial
          ref={backMatRef}
          map={plateTex}
          transparent
          alphaTest={0.22}
          roughness={0.55}
          metalness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Primary pillowed convex 3D anatomical surface */}
      <mesh geometry={frontGeo}>
        <meshStandardMaterial
          ref={frontMatRef}
          map={plateTex}
          transparent
          alphaTest={0.14}
          roughness={0.32}
          metalness={0.08}
          side={THREE.FrontSide}
        />
      </mesh>

      {/* CAP golden 3D lipid droplets */}
      <group ref={dropletGroupRef}>
        {droplets.map((d, i) => (
          <mesh key={i} position={d.pos} scale={d.scale}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial
              color="#f0bd73"
              emissive="#d69a58"
              emissiveIntensity={0.62}
              roughness={0.22}
              metalness={0.15}
              transparent
              opacity={0}
            />
          </mesh>
        ))}
      </group>

      {/* Fibrosis delicate 3D collagen filament arcs */}
      <group ref={webGroupRef}>
        {filaments.map((geo, i) => (
          <mesh key={i} geometry={geo}>
            <meshStandardMaterial
              color="#e6ece1"
              emissive="#c9d4c0"
              emissiveIntensity={0.22}
              roughness={0.62}
              transparent
              opacity={0}
            />
          </mesh>
        ))}
      </group>

      {/* Refined 3D ultrasound probe head resting near right intercostal side */}
      <group position={[-2.35, 0.08, 0.36]} rotation={[0, 0.14, -Math.PI / 2]}>
        <mesh position={[0, -0.34, 0]}>
          <cylinderGeometry args={[0.14, 0.22, 0.62, 28]} />
          <meshStandardMaterial color="#e9e2d5" roughness={0.26} metalness={0.16} />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.13, 0.145, 0.16, 28]} />
          <meshStandardMaterial color="#d69a58" roughness={0.28} metalness={0.42} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.11, 0.13, 0.07, 28]} />
          <meshStandardMaterial color="#29483d" roughness={0.35} metalness={0.25} />
        </mesh>
      </group>

      {/* Expanding 3D acoustic shear-wave torus ripples travelling into the right lobe */}
      <mesh ref={ring1Ref} position={[-2.02, 0.08, 0.36]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.24, 0.014, 14, 52]} />
        <meshBasicMaterial color="#e6b982" transparent opacity={0.75} />
      </mesh>
      <mesh ref={ring2Ref} position={[-2.02, 0.08, 0.36]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.24, 0.012, 14, 52]} />
        <meshBasicMaterial color="#c9d4c0" transparent opacity={0.6} />
      </mesh>
      <mesh ref={ring3Ref} position={[-2.02, 0.08, 0.36]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.24, 0.01, 14, 52]} />
        <meshBasicMaterial color="#d69a58" transparent opacity={0.5} />
      </mesh>
      <mesh ref={beamRef} position={[-2.0, 0.08, 0.36]} rotation={[0, Math.PI / 2, 0]}>
        <ringGeometry args={[0.08, 0.2, 32]} />
        <meshBasicMaterial color="#f0c892" side={THREE.DoubleSide} transparent opacity={0.45} />
      </mesh>
    </group>
  );
};

interface LiverWebGLCanvasProps {
  progressRef: React.MutableRefObject<number>;
  reduced: boolean;
  stillFallbackSrc: string;
}

export const LiverWebGLCanvas: React.FC<LiverWebGLCanvasProps> = ({
  progressRef,
  reduced,
  stillFallbackSrc,
}) => {
  const [glbUrl, setGlbUrl] = useState<string | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const target = withBase('/models/liver.glb');
    fetch(target, { method: 'HEAD' })
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (res.ok && (ct.includes('octet-stream') || ct.includes('gltf'))) {
          setGlbUrl(target);
        }
      })
      .catch(() => {
        // Fallback to sculpted volumetric anatomical 3D liver seamlessly
      });
  }, []);

  const fallbackUI = (
    <div className="flex h-full w-full items-center justify-center p-6">
      <img
        src={withBase('/images/liver-3d-plate.webp') || stillFallbackSrc}
        alt="Liver illustration"
        className="max-h-full w-auto max-w-full object-contain drop-shadow-2xl"
      />
    </div>
  );

  if (contextLost) return fallbackUI;

  return (
    <WebGLErrorBoundary fallback={fallbackUI}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.05, 5.25], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
        className="h-full w-full"
      >
        <ambientLight intensity={1.15} color="#f8f2e6" />
        <directionalLight position={[4.5, 4, 5.5]} intensity={1.6} color="#fff3df" />
        <directionalLight position={[-4.5, 1.5, 3]} intensity={0.85} color="#c9d4c0" />
        <pointLight position={[-2.2, 0.2, 2.5]} intensity={1.3} color="#d69a58" distance={8} />

        <Suspense fallback={null}>
          {glbUrl ? (
            <GLBLiverModel url={glbUrl} progressRef={progressRef} reduced={reduced} />
          ) : (
            <VolumetricAnatomicalLiver progressRef={progressRef} reduced={reduced} />
          )}
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  );
};

export default LiverWebGLCanvas;
