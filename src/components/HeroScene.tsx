import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Globe() {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => {
    return Array.from({ length: 34 }, (_, index) => {
      const phi = Math.acos(1 - 2 * (index + 0.5) / 34);
      const theta = Math.PI * (1 + Math.sqrt(5)) * index;
      const radius = 1.45;
      return new THREE.Vector3(
        Math.cos(theta) * Math.sin(phi) * radius,
        Math.cos(phi) * radius,
        Math.sin(theta) * Math.sin(phi) * radius,
      );
    });
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.elapsedTime * 0.14 + pointer.x * 0.18;
    group.current.rotation.x = pointer.y * 0.12;
  });

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1.2, 36, 36]} />
        <meshPhysicalMaterial
          color="#60A5FA"
          roughness={0.18}
          metalness={0.35}
          clearcoat={0.65}
          transparent
          opacity={0.36}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.27, 24, 24]} />
        <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.18} />
      </mesh>
      {nodes.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[index % 7 === 0 ? 0.034 : 0.022, 8, 8]} />
          <meshBasicMaterial color={index % 5 === 0 ? '#FFFFFF' : '#38BDF8'} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingObjects() {
  const shapes = [
    { position: [-2.4, 0.7, -0.2], color: '#2563EB', geometry: 'box' },
    { position: [2.15, -0.2, 0.1], color: '#38BDF8', geometry: 'torus' },
    { position: [1.7, 1.3, -0.4], color: '#FFFFFF', geometry: 'octa' },
    { position: [-1.7, -1.25, 0.2], color: '#60A5FA', geometry: 'capsule' },
  ] as const;

  return (
    <>
      {shapes.map((shape, index) => (
        <mesh key={shape.geometry} position={shape.position as [number, number, number]} rotation={[index * 0.45, index * 0.3, 0]}>
            {shape.geometry === 'box' && <boxGeometry args={[0.42, 0.42, 0.42]} />}
            {shape.geometry === 'torus' && <torusGeometry args={[0.24, 0.045, 12, 32]} />}
            {shape.geometry === 'octa' && <octahedronGeometry args={[0.28]} />}
            {shape.geometry === 'capsule' && <capsuleGeometry args={[0.14, 0.44, 6, 12]} />}
            <meshStandardMaterial
              color={shape.color}
              emissive={shape.color}
              emissiveIntensity={0.18}
              metalness={0.75}
              roughness={0.22}
            />
          </mesh>
      ))}
    </>
  );
}

function StarField() {
  const positions = useMemo(() => {
    const values = new Float32Array(520 * 3);
    for (let index = 0; index < values.length; index += 3) {
      values[index] = (Math.random() - 0.5) * 24;
      values[index + 1] = (Math.random() - 0.5) * 16;
      values[index + 2] = -Math.random() * 16;
    }
    return values;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#60A5FA" size={0.018} transparent opacity={0.62} sizeAttenuation />
    </points>
  );
}

function Rig() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.42, 0.045);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.28, 0.045);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      dpr={[0.8, 1.2]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.75} />
      <pointLight position={[2, 3, 3]} intensity={11} color="#60A5FA" />
      <pointLight position={[-3, -2, 2]} intensity={8} color="#2563EB" />
      <StarField />
      <Globe />
      <FloatingObjects />
      <Rig />
    </Canvas>
  );
}
