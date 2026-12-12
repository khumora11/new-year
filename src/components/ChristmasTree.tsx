import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";


function Tree() {
  const treeRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (treeRef.current) {
      treeRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    }
  });

  return (
    
    <group ref={treeRef}>
      {[0, 1, 2].map((level) => (
        <mesh
          key={level}
          position={[0, level * 0.9, 0]}
        >
          <coneGeometry
            args={[1.3 - level * 0.3, 1.5, 32]}
          />
          <meshStandardMaterial
            color="#0c8b59"
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>
      ))}
      
{/* 3D Christmas ornaments */}
{[
  [-0.55, 0.15, 0.65],
  [0.55, 0.15, 0.65],
  [-0.35, 0.75, 0.85],
  [0.35, 0.75, 0.85],
  [-0.3, 1.45, 0.55],
  [0.3, 1.45, 0.55],
  [0, 2.05, 0.35],
].map((position, index) => (
  <mesh
    key={index}
    position={position as [number, number, number]}
  >
    <sphereGeometry args={[0.13, 32, 32]} />
    <meshStandardMaterial
      color={["#ffd700", "#e63946", "#ffffff"][index % 3]}
      metalness={0.85}
      roughness={0.12}
      emissive="#5c3500"
      emissiveIntensity={0.3}
    />
  </mesh>
))}


      <mesh position={[0, -1.1, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 0.8, 16]} />
        <meshStandardMaterial color="#79502d" />
      </mesh>

      <mesh position={[0, 2.3, 0]}>
        <octahedronGeometry args={[0.3]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#ffb700"
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  );
}

export default function ChristmasTree() {
  return (
    <div className="h-[450px] w-full">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <pointLight position={[3, 5, 5]} intensity={50} />
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.4}>
          <Tree />
        </Float>
        <Sparkles
          count={100}
          scale={6}
          size={3}
          speed={0.5}
          color="#ffd700"
        />
      </Canvas>
    </div>
  );
}
