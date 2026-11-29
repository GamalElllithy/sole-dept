import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, Lightformer, ContactShadows } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

export const MODEL_URL = import.meta.env.BASE_URL + 'models/shoe.glb'; // swap this file/path to change the 3D model
export const VARIANTS: Record<string, number> = { midnight: 0, beach: 1, street: 2 };
export const VIEWS: Record<string, [number, number, number]> = { hero: [2.6, 1.3, 3.0], side: [0, 0.5, 4.2], heel: [-3.2, 1.0, -2.2], top: [0.3, 4.4, 0.5], detail: [1.3, 0.9, 1.6] };

function Shoe({ variant, spin, pointer, rot = [0, 0, 0] }: { variant: string; spin: boolean; pointer: boolean; rot?: [number, number, number] }) {
  const gltf = useGLTF(MODEL_URL);
  const scene = useMemo(() => {
    const c = gltf.scene.clone(true);
    const box = new THREE.Box3().setFromObject(c); const size = box.getSize(new THREE.Vector3()); const ctr = box.getCenter(new THREE.Vector3());
    const k = 2.6 / Math.max(size.x, size.y, size.z);
    const wrap = new THREE.Group(); c.position.sub(ctr); c.position.y += size.y / 2; wrap.add(c); wrap.scale.setScalar(k); wrap.position.y = -0.62; return wrap;
  }, [gltf.scene]);
  const [mats, setMats] = useState<THREE.Material[]>([]);
  const g = useRef<THREE.Group>(null);
  useEffect(() => { let on = true; (gltf.parser as any).getDependencies('material').then((m: THREE.Material[]) => on && setMats(m)); return () => { on = false; }; }, [gltf]);
  useEffect(() => {
    if (!mats.length) return;
    const m = mats[VARIANTS[variant] ?? 2];
    scene.traverse((o: any) => { if (o.isMesh) { o.material = m; o.castShadow = true; } });
  }, [mats, variant, scene]);
  useFrame((s, d) => {
    if (!g.current) return;
    if (spin) g.current.rotation.y += d * 0.35;
    if (pointer) { g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, s.pointer.x * 0.6 + 0.5, 0.06); g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -s.pointer.y * 0.2, 0.06); g.current.position.y = Math.sin(s.clock.elapsedTime * 1.2) * 0.05; }
  });
  return <group ref={g} rotation={rot}><primitive object={scene} /></group>;
}

function Rig({ view, controls }: { view: string; controls: boolean }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(...VIEWS[view]));
  useEffect(() => { target.current.set(...VIEWS[view]); }, [view]);
  useFrame(() => { if (controls) camera.position.lerp(target.current, 0.06); });
  return null;
}

export default function ShoeScene({ variant = 'street', spin = true, pointer = false, controls = false, view = 'hero', shadow = true, transparent = true, zoom = 0.62 }: { variant?: string; spin?: boolean; pointer?: boolean; controls?: boolean; view?: string; shadow?: boolean; transparent?: boolean; zoom?: number }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: VIEWS.hero, fov: 32 / zoom }} gl={{ alpha: transparent, antialias: true, preserveDrawingBuffer: true }} shadows>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 6, 3]} intensity={2.2} castShadow />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={4} position={[0, 5, 0]} scale={[10, 10, 1]} rotation-x={Math.PI / 2} />
          <Lightformer form="rect" intensity={3} position={[-5, 1, 2]} scale={[6, 4, 1]} rotation-y={Math.PI / 2} />
          <Lightformer form="rect" intensity={3} position={[5, 1, -2]} scale={[6, 4, 1]} rotation-y={-Math.PI / 2} />
          <Lightformer form="ring" color="#D8FF3F" intensity={2} position={[0, 1, -5]} scale={6} />
        </Environment>
        <Shoe variant={variant} spin={spin && !controls} pointer={pointer} />
        {shadow && <ContactShadows position={[0, -0.62, 0]} opacity={0.35} scale={8} blur={2.6} far={2} />}
      </Suspense>
      {controls && <><OrbitControls enablePan={false} minDistance={2} maxDistance={7} autoRotate autoRotateSpeed={0.8} enableDamping /><Rig view={view} controls={controls} /></>}
    </Canvas>
  );
}
useGLTF.preload(MODEL_URL);
