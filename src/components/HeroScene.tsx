import { Environment, Float, Lightformer } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const BLUE = '#1F78FF';

/**
 * "The Core": ClavarTech's hero sculpture.
 * A polished chrome knot (engineering) wrapped around a glowing accent lattice (the idea),
 * orbited by a ring of data blocks. Lit by in-scene Lightformers, so no HDRI download.
 */
function Sculpture({ mobile }: { mobile: boolean }) {
  const rig = useRef<THREE.Group>(null);
  const knot = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const orbit = useRef<THREE.Group>(null);

  const bits = useMemo(() => {
    const count = mobile ? 14 : 22;
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2;
      const r = 2.35 + (i % 3) * 0.08;
      return {
        position: [Math.cos(a) * r, Math.sin(a * 3) * 0.06, Math.sin(a) * r] as [number, number, number],
        scale: i % 5 === 0 ? 0.11 : 0.06,
        accent: i % 7 === 0,
      };
    });
  }, [mobile]);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    if (rig.current) {
      const target = mobile ? 0.88 : 0.8;
      const sc = THREE.MathUtils.lerp(rig.current.scale.x, target, 0.04);
      rig.current.scale.setScalar(sc);
      rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, state.pointer.x * 0.45, 0.04);
      rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, -state.pointer.y * 0.25, 0.04);
    }
    if (knot.current) {
      knot.current.rotation.y += d * 0.12;
      knot.current.rotation.z += d * 0.05;
    }
    if (core.current) {
      core.current.rotation.x -= d * 0.25;
      core.current.rotation.y += d * 0.18;
    }
    if (orbit.current) orbit.current.rotation.y += d * 0.1;
  });

  const seg = mobile ? [180, 24] : [320, 40];

  return (
    <group ref={rig} position={mobile ? [0, 0.35, 0] : [2.05, 0.15, 0]} scale={mobile ? 0.7 : 0.64}>
      <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.55}>
        <mesh ref={knot}>
          <torusKnotGeometry args={[1.05, 0.3, seg[0], seg[1], 2, 3]} />
          <meshPhysicalMaterial
            color="#e7e6df"
            metalness={1}
            roughness={0.13}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.35}
          />
        </mesh>
        <mesh ref={core}>
          <icosahedronGeometry args={[0.5, 1]} />
          <meshBasicMaterial color={BLUE} wireframe transparent opacity={0.9} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.17, 24, 24]} />
          <meshBasicMaterial color={BLUE} />
        </mesh>
      </Float>

      <group rotation={[0.42, 0, -0.18]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.35, 0.006, 8, 200]} />
          <meshBasicMaterial color={BLUE} transparent opacity={0.55} />
        </mesh>
        <group ref={orbit}>
          {bits.map((bit, i) => (
            <mesh key={i} position={bit.position} rotation={[i, i * 0.5, 0]} scale={bit.scale}>
              <boxGeometry args={[1, 1, 1]} />
              {bit.accent ? (
                <meshBasicMaterial color={BLUE} />
              ) : (
                <meshStandardMaterial color="#d8d7d0" metalness={1} roughness={0.2} />
              )}
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

function StudioLights() {
  return (
    <Environment resolution={256} frames={1}>
      {/* key light: wide soft box overhead */}
      <Lightformer form="rect" intensity={4} color="#ffffff" scale={[10, 2, 1]} position={[0, 5, -3]} rotation-x={Math.PI / 2} />
      {/* accent rim from the left: the brand colour shows up in the reflections */}
      <Lightformer form="rect" intensity={7} color={BLUE} scale={[2.5, 9, 1]} position={[-6, 0, 0]} rotation-y={Math.PI / 2} />
      {/* cool fill from the right */}
      <Lightformer form="rect" intensity={2.5} color="#ffffff" scale={[2, 9, 1]} position={[6, 1, 1]} rotation-y={-Math.PI / 2} />
      {/* catch-light ring in front */}
      <Lightformer form="ring" intensity={2} color="#ffffff" scale={3} position={[0, 0, 7]} />
      {/* dark floor so the chrome keeps contrast */}
      <Lightformer form="rect" intensity={0.2} color="#111111" scale={[20, 20, 1]} position={[0, -6, 0]} rotation-x={-Math.PI / 2} />
    </Environment>
  );
}

export function HeroScene({ active = true, mobile = false }: { active?: boolean; mobile?: boolean }) {
  return (
    <Canvas
      aria-hidden="true"
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 7], fov: 35 }}
      dpr={mobile ? [1, 1.5] : [1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <StudioLights />
      <Sculpture mobile={mobile} />
    </Canvas>
  );
}
