import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useMotionPreference } from '../../context/MotionContext';

function AboutStudioEnv() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#0a1528');
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 12),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 2.1, 2.6), side: THREE.DoubleSide })
    );
    panel.position.set(0, 7, 3);
    panel.rotation.x = Math.PI / 2;
    envScene.add(panel);
    const rt = pmrem.fromScene(envScene, 0.04);
    scene.environment = rt.texture;
    return () => {
      scene.environment = null;
      rt.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function OrbitalCore({ reducedMotion }: { reducedMotion: boolean }) {
  const coreRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (coreRef.current) coreRef.current.rotation.y += delta * 0.35;
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.4;
    if (ringBRef.current) ringBRef.current.rotation.x -= delta * 0.3;
  });

  return (
    <group ref={coreRef} scale={0.9}>
      <mesh position={[0, -0.35, 0.25]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[2.2, 0.08, 1.5]} />
        <meshStandardMaterial color="#b9c9de" metalness={0.78} roughness={0.24} />
      </mesh>
      <group position={[0, -0.31, -0.48]} rotation={[-0.28, 0, 0]}>
        <mesh position={[0, 0.72, 0]}>
          <boxGeometry args={[2.2, 1.42, 0.06]} />
          <meshStandardMaterial color="#c4d3e6" metalness={0.8} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.72, 0.036]}>
          <planeGeometry args={[2.0, 1.24]} />
          <meshStandardMaterial
            color="#087FD1"
            emissive="#16B9E9"
            emissiveIntensity={0.75}
            roughness={0.2}
          />
        </mesh>
      </group>

      <mesh ref={ringARef} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[1.95, 0.025, 16, 80]} />
        <meshStandardMaterial color="#16B9E9" emissive="#16B9E9" emissiveIntensity={1.1} />
      </mesh>
      <mesh ref={ringBRef} rotation={[-Math.PI / 4, -0.4, 0]}>
        <torusGeometry args={[2.25, 0.018, 16, 80]} />
        <meshStandardMaterial color="#087FD1" emissive="#087FD1" emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
}

export function About3DCanvas() {
  const { reducedMotion } = useMotionPreference();

  return (
    <div className="relative h-[340px] w-full sm:h-[400px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(22, 185, 233, 0.22) 0%, rgba(7, 86, 165, 0.12) 45%, rgba(16, 24, 39, 0) 70%)',
        }}
      />
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0.9, 5.8], fov: 38 }} gl={{ antialias: true, alpha: true }}>
        <AboutStudioEnv />
        <hemisphereLight args={['#e0f2fe', '#0b1528', 1.2]} />
        <directionalLight position={[4, 5, 5]} intensity={1.9} color="#ffffff" />
        <pointLight position={[-4, 2, 3]} intensity={2} color="#16B9E9" />
        <OrbitalCore reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
