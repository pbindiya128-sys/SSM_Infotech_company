import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useMotionPreference } from '../../context/MotionContext';

/**
 * Generates a procedural studio HDRI-like environment map so brushed aluminum
 * and glass surfaces reflect realistic softboxes & cyan rim lights with zero network fetches.
 */
function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#0a1528');

    // Overhead white studio softbox
    const topLight = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.4, 2.8), side: THREE.DoubleSide })
    );
    topLight.position.set(0, 8, 2);
    topLight.rotation.x = Math.PI / 2;
    envScene.add(topLight);

    // Front-left electric cyan rim panel
    const cyanPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 8),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 1.85, 2.4), side: THREE.DoubleSide })
    );
    cyanPanel.position.set(-7, 2, 5);
    cyanPanel.lookAt(0, 0, 0);
    envScene.add(cyanPanel);

    // Right technology-blue fill panel
    const bluePanel = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 8),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 1.1, 2.2), side: THREE.DoubleSide })
    );
    bluePanel.position.set(7, 2, 4);
    bluePanel.lookAt(0, 0, 0);
    envScene.add(bluePanel);

    // Rear cool-white rim for back-of-lid highlights during 360 rotation
    const backPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 6),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 1.6, 2.2), side: THREE.DoubleSide })
    );
    backPanel.position.set(0, 3, -8);
    backPanel.lookAt(0, 0, 0);
    envScene.add(backPanel);

    const renderTarget = pmrem.fromScene(envScene, 0.04);
    scene.environment = renderTarget.texture;

    return () => {
      scene.environment = null;
      renderTarget.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

function createScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 1024, 640);
    bg.addColorStop(0, '#061529');
    bg.addColorStop(0.55, '#0756A5');
    bg.addColorStop(1, '#16B9E9');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 640);

    const glow = ctx.createRadialGradient(740, 200, 20, 740, 200, 420);
    glow.addColorStop(0, 'rgba(22, 185, 233, 0.8)');
    glow.addColorStop(0.5, 'rgba(8, 127, 209, 0.28)');
    glow.addColorStop(1, 'rgba(16, 24, 39, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1024, 640);

    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 0; y <= 640; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(10, 20, 38, 0.62)';
    ctx.strokeStyle = 'rgba(22, 185, 233, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(64, 72, 896, 496, 28);
    ctx.fill();
    ctx.stroke();

    ['#16B9E9', '#38BDF8', '#FFFFFF'].forEach((color, idx) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(112 + idx * 24, 114, 6, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 22px Inter, sans-serif';
    ctx.fillText('SSM INFOTECH  ·  MORADABAD', 112, 190);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 54px Inter, sans-serif';
    ctx.fillText('NEXT-GEN COMPUTING', 112, 265);

    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '500 24px Inter, sans-serif';
    ctx.fillText('New Laptops  ·  Refurbished Fleet  ·  Wholesale', 112, 315);

    const pills = ['QUALITY TESTED', 'ENTERPRISE GRADE', 'BULK READY'];
    pills.forEach((label, idx) => {
      const px = 112 + idx * 255;
      ctx.fillStyle = 'rgba(22, 185, 233, 0.2)';
      ctx.strokeStyle = 'rgba(22, 185, 233, 0.65)';
      ctx.beginPath();
      ctx.roundRect(px, 375, 232, 54, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 17px Inter, sans-serif';
      ctx.fillText(label, px + 24, 408);
    });

    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    for (let x = 112; x <= 910; x += 12) {
      const y = 498 + Math.sin(x * 0.018) * 18;
      if (x === 112) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createLidBadgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 160);
    ctx.fillStyle = '#16B9E9';
    ctx.font = 'bold 54px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SSM INFOTECH', 256, 80);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function LaptopModel({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const screenTexture = useMemo(() => createScreenTexture(), []);
  const badgeTexture = useMemo(() => createLidBadgeTexture(), []);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
      badgeTexture.dispose();
    };
  }, [screenTexture, badgeTexture]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    if (reducedMotion) {
      group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, -0.35, 0.08);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0.14, 0.08);
      group.position.y = THREE.MathUtils.lerp(group.position.y, 0.18, 0.08);
      return;
    }

    const t = state.clock.getElapsedTime();
    // Smooth, balanced 360-degree showcase rotation + graceful levitation + mouse parallax
    group.rotation.y += delta * 0.38;
    const targetTiltX = 0.15 + pointer.y * 0.12;
    const targetTiltZ = -pointer.x * 0.07;
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetTiltX, 0.05);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetTiltZ, 0.05);
    group.position.y = 0.18 + Math.sin(t * 1.4) * 0.12;
  });

  const keys = useMemo(() => {
    const arr: [number, number][] = [];
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 13; col++) {
        arr.push([-1.14 + col * 0.19, -0.54 + row * 0.15]);
      }
    }
    return arr;
  }, []);

  return (
    <group ref={groupRef} position={[0, 0.18, 0]} rotation={[0.15, -0.45, 0]} scale={0.92}>
      {/* Brushed Titanium-Silver Unibody Base Chassis */}
      <mesh castShadow receiveShadow position={[0, 0, 0.15]}>
        <boxGeometry args={[3.0, 0.095, 2.08]} />
        <meshStandardMaterial color="#b9c9de" metalness={0.78} roughness={0.24} />
      </mesh>

      {/* Precision Electric-Cyan Chamfer Trim */}
      <mesh position={[0, -0.044, 0.15]}>
        <boxGeometry args={[3.02, 0.012, 2.1]} />
        <meshStandardMaterial
          color="#16B9E9"
          emissive="#16B9E9"
          emissiveIntensity={0.8}
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>

      {/* Dark Slate Keyboard Deck Recess */}
      <mesh position={[0, 0.05, -0.06]}>
        <boxGeometry args={[2.58, 0.008, 0.92]} />
        <meshStandardMaterial color="#182438" metalness={0.45} roughness={0.5} />
      </mesh>

      {/* Illuminated Keycaps */}
      {keys.map(([kx, kz], index) => (
        <mesh key={index} position={[kx, 0.06, kz + 0.13]}>
          <boxGeometry args={[0.145, 0.016, 0.11]} />
          <meshStandardMaterial
            color="#1f2d44"
            emissive="#16B9E9"
            emissiveIntensity={0.35}
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Precision Glass Trackpad */}
      <mesh position={[0, 0.052, 0.7]}>
        <boxGeometry args={[1.02, 0.006, 0.6]} />
        <meshStandardMaterial color="#8fa5c2" metalness={0.65} roughness={0.14} />
      </mesh>

      {/* Anodized Blue Hinge */}
      <mesh position={[0, 0.068, -0.89]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 2.45, 24]} />
        <meshStandardMaterial color="#087FD1" metalness={0.82} roughness={0.22} />
      </mesh>

      {/* Lid / Screen Group */}
      <group position={[0, 0.075, -0.89]} rotation={[-0.28, 0, 0]}>
        {/* Bright Brushed Silver Aluminum Lid Backing */}
        <mesh position={[0, 0.93, -0.025]} castShadow>
          <boxGeometry args={[3.0, 1.9, 0.055]} />
          <meshStandardMaterial color="#c4d3e6" metalness={0.82} roughness={0.22} />
        </mesh>

        {/* Glowing SSM INFOTECH Badge on Back of Lid (looks clean during 360 rotation) */}
        <mesh position={[0, 0.96, -0.055]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[1.45, 0.45]} />
          <meshBasicMaterial map={badgeTexture} transparent />
        </mesh>

        {/* Thin Cyan Accent Bar on Lid Back */}
        <mesh position={[0, 0.68, -0.054]}>
          <boxGeometry args={[0.9, 0.018, 0.008]} />
          <meshStandardMaterial color="#16B9E9" emissive="#16B9E9" emissiveIntensity={1.2} />
        </mesh>

        {/* Slim Display Bezel */}
        <mesh position={[0, 0.93, 0.008]}>
          <boxGeometry args={[2.88, 1.78, 0.01]} />
          <meshStandardMaterial color="#080e1a" roughness={0.2} metalness={0.3} />
        </mesh>

        {/* Active Illuminated Display */}
        <mesh position={[0, 0.93, 0.016]}>
          <planeGeometry args={[2.76, 1.66]} />
          <meshStandardMaterial
            map={screenTexture}
            emissiveMap={screenTexture}
            emissive="#ffffff"
            emissiveIntensity={0.95}
            roughness={0.16}
          />
        </mesh>
      </group>
    </group>
  );
}

function HolographicPlatform({ reducedMotion }: { reducedMotion: boolean }) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const middleRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.25;
    }
    if (middleRingRef.current) {
      middleRingRef.current.rotation.z -= delta * 0.4;
    }
    if (innerRingRef.current) {
      const s = 1 + Math.sin(t * 2.0) * 0.035;
      innerRingRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group position={[0, -1.02, 0]}>
      {/* Sleek Translucent Energy Disc (no harsh dark slab) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.05, 64]} />
        <meshBasicMaterial color="#0756A5" transparent opacity={0.14} />
      </mesh>

      {/* Outer Dashed-Feel Cyan Ring */}
      <mesh ref={outerRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[1.95, 2.04, 72]} />
        <meshBasicMaterial color="#16B9E9" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>

      {/* Middle Technology-Blue Ring */}
      <mesh ref={middleRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[1.52, 1.58, 64]} />
        <meshBasicMaterial color="#087FD1" transparent opacity={0.75} side={THREE.DoubleSide} />
      </mesh>

      {/* Inner Pulsing Halo Ring */}
      <mesh ref={innerRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[1.02, 1.07, 48]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function FloatingTechNodes({ reducedMotion }: { reducedMotion: boolean }) {
  const nodesRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 160;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.8 + Math.random() * 2.8;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.35) * 3.4;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (nodesRef.current) {
      nodesRef.current.rotation.y += delta * 0.16;
      nodesRef.current.children.forEach((child, idx) => {
        child.position.y += Math.sin(t * 1.2 + idx * 1.5) * 0.0018;
        child.rotation.x += delta * 0.35;
        child.rotation.y += delta * 0.28;
      });
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.05;
    }
  });

  return (
    <>
      <group ref={nodesRef}>
        <mesh position={[-2.45, 1.05, -0.3]}>
          <octahedronGeometry args={[0.17, 0]} />
          <meshStandardMaterial color="#16B9E9" wireframe emissive="#16B9E9" emissiveIntensity={1.1} />
        </mesh>
        <mesh position={[2.45, 0.85, 0.2]}>
          <icosahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#38BDF8" wireframe emissive="#087FD1" emissiveIntensity={1.1} />
        </mesh>
        <mesh position={[2.1, -0.45, -1.25]}>
          <boxGeometry args={[0.18, 0.18, 0.18]} />
          <meshStandardMaterial color="#16B9E9" metalness={0.7} roughness={0.2} emissive="#087FD1" emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[-2.15, -0.35, 1.15]}>
          <torusGeometry args={[0.14, 0.032, 16, 32]} />
          <meshStandardMaterial color="#16B9E9" emissive="#16B9E9" emissiveIntensity={1.1} />
        </mesh>
      </group>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#38BDF8" size={0.036} transparent opacity={0.65} sizeAttenuation />
      </points>
    </>
  );
}

function SceneRig({ reducedMotion }: { reducedMotion: boolean }) {
  const rigRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame(() => {
    if (!rigRef.current || reducedMotion) return;
    rigRef.current.position.x = THREE.MathUtils.lerp(rigRef.current.position.x, pointer.x * 0.2, 0.04);
    rigRef.current.position.y = THREE.MathUtils.lerp(rigRef.current.position.y, pointer.y * 0.12, 0.04);
  });

  return (
    <group ref={rigRef}>
      <LaptopModel reducedMotion={reducedMotion} />
      <HolographicPlatform reducedMotion={reducedMotion} />
      <FloatingTechNodes reducedMotion={reducedMotion} />
    </group>
  );
}

export function Hero3DCanvas() {
  const { reducedMotion } = useMotionPreference();
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  if (!webglReady) {
    return (
      <div className="relative flex h-[380px] w-full items-center justify-center sm:h-[480px]">
        <img
          src="/images/laptop-pro-silver.jpg"
          alt="SSM INFOTECH Flagship Laptop"
          className="max-h-full rounded-3xl object-contain shadow-[0_20px_70px_rgba(22,185,233,0.35)]"
        />
      </div>
    );
  }

  return (
    <div className="relative h-[400px] w-full sm:h-[480px] lg:h-[560px]" aria-label="Interactive 3D Laptop Showcase">
      {/* Smooth Radial Glow (standard CSS radial-gradient so no clipping artifacts) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(22, 185, 233, 0.24) 0%, rgba(8, 127, 209, 0.14) 36%, rgba(16, 24, 39, 0) 68%)',
        }}
      />
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 1.55, 7.2], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
      >
        <StudioEnvironment />
        <hemisphereLight args={['#e0f2fe', '#0b1528', 1.25]} />
        <directionalLight position={[5, 8, 6]} intensity={2.1} color="#ffffff" />
        <directionalLight position={[-6, 4, -5]} intensity={1.3} color="#38BDF8" />
        <pointLight position={[-4, 2.5, 4]} intensity={2.4} color="#16B9E9" />
        <pointLight position={[4, -0.5, 3]} intensity={1.8} color="#087FD1" />
        <SceneRig reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
