
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Html } from "@react-three/drei";
import { useRef, useState } from "react";
import type { Group } from "three";
import { useTranslation } from "react-i18next";

function Gift({ opened, onOpen }: {
  opened: boolean;
  onOpen: () => void;
}) {
  const lidRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (lidRef.current) {
      const target = opened ? -1.8 : 0;
      lidRef.current.rotation.x +=
        (target - lidRef.current.rotation.x) *
        Math.min(delta * 3, 1);
    }
  });

  return (
    <group onClick={onOpen}>
      {/* Gift body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.7, 1.3, 1.4]} />
        <meshStandardMaterial
          color="#b91c35"
          metalness={0.35}
          roughness={0.3}
        />
      </mesh>

      {/* Vertical ribbon */}
      <mesh position={[0, 0, 0.71]}>
        <boxGeometry args={[0.22, 1.3, 0.04]} />
        <meshStandardMaterial color="#ffd700" metalness={0.8} />
      </mesh>

      {/* Horizontal ribbon */}
      <mesh position={[0, 0, 0.73]}>
        <boxGeometry args={[1.7, 0.2, 0.05]} />
        <meshStandardMaterial color="#ffd700" metalness={0.8} />
      </mesh>

      {/* Lid */}
      <group ref={lidRef} position={[0, 0.7, -0.65]}>
        <mesh position={[0, 0.1, 0.65]}>
          <boxGeometry args={[1.85, 0.22, 1.55]} />
          <meshStandardMaterial
            color="#dc3545"
            metalness={0.4}
            roughness={0.25}
          />
        </mesh>

        <mesh position={[0, 0.23, 0.65]}>
          <boxGeometry args={[0.22, 0.04, 1.56]} />
          <meshStandardMaterial color="#ffd700" />
        </mesh>
      </group>

      {/* Golden bow */}
      <mesh position={[0, 0.95, 0]}>
        <torusGeometry args={[0.22, 0.07, 16, 32]} />
        <meshStandardMaterial
          color="#ffd700"
          metalness={0.9}
        />
      </mesh>
    </group>
  );
}


export default function GiftBox({
  onOpen,
}: {
  onOpen: () => void;
}) {
  const [opened, setOpened] = useState(false);
  const { t } = useTranslation();

  const handleOpen = () => {
    if (opened) return;

    setOpened(true);

    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <div className="relative mx-auto h-[400px] w-full max-w-lg">
      <Canvas camera={{ position: [0, 2, 6], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <pointLight
          position={[3, 5, 5]}
          intensity={40}
          color="#ffd700"
        />

        <Sparkles
          count={100}
          scale={5}
          size={3}
          color="#ffd700"
        />

        <Float speed={2} floatIntensity={0.3}>
          <Gift
            opened={opened}
            onOpen={handleOpen}
          />
        </Float>
      </Canvas>

      <p className="absolute bottom-2 left-0 w-full text-center text-sm text-amber-200">
        🎁 {t("giftHint")}
      </p>
    </div>
  );
}
