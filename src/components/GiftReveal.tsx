
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Heart, Sparkles, X } from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles as ThreeSparkles } from "@react-three/drei";
import type { Group } from "three";

const photos = Array.from(
  { length: 24 },
  (_, index) =>
    `/${index + 1}.${index === 23 ? "png" : "jpg"}`
);
const positions = Array.from(
  { length: photos.length },
  (_, index) => {
    const t = (Math.PI * 2 * index) / photos.length;

    const x = 16 * Math.pow(Math.sin(t), 3);

    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);

    return {
      x: x * 9.5,
      y: -y * 8.5,
      rotate: (index % 5 - 2) * 3,
    };
  }
);

// 3D SOVG'A
function Gift3D({
  opened,
  onOpen,
}: {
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
      {/* Sovg'a tanasi */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 1.7, 1.6]} />
        <meshStandardMaterial
          color="#c41230"
          metalness={0.35}
          roughness={0.25}
        />
      </mesh>

      {/* Oldingi oltin lenta */}
      <mesh position={[0, 0, 0.81]}>
        <boxGeometry args={[0.3, 1.7, 0.04]} />
        <meshStandardMaterial
          color="#ffd700"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Yuqori lenta */}
      <mesh position={[0, 0.87, 0]}>
        <boxGeometry args={[2.1, 0.16, 1.7]} />
        <meshStandardMaterial color="#ffd700" />
      </mesh>

      {/* Qopqoq */}
      <group ref={lidRef} position={[0, 0.9, -0.75]}>
        <mesh position={[0, 0.12, 0.75]}>
          <boxGeometry args={[2.15, 0.3, 1.75]} />
          <meshStandardMaterial
            color="#e51b3e"
            metalness={0.4}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[0, 0.28, 0.75]}>
          <boxGeometry args={[0.3, 0.04, 1.76]} />
          <meshStandardMaterial color="#ffd700" />
        </mesh>
      </group>

      {/* Oltin bant */}
      <mesh position={[-0.3, 1.95, 0]}>
        <torusGeometry args={[0.3, 0.08, 16, 32]} />
        <meshStandardMaterial
          color="#ffd700"
          metalness={0.8}
        />
      </mesh>

      <mesh position={[0.3, 1.95, 0]}>
        <torusGeometry args={[0.3, 0.08, 16, 32]} />
        <meshStandardMaterial
          color="#ffd700"
          metalness={0.8}
        />
      </mesh>

      <mesh position={[0, 1.9, 0]}>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshStandardMaterial color="#ffdf32" />
      </mesh>
    </group>
  );
}

function GiftScene({
  opened,
  onOpen,
}: {
  opened: boolean;
  onOpen: () => void;
}) {
  return (
    <Canvas camera={{ position: [0, 0.5, 7], fov: 40 }}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[4, 5, 5]} intensity={3} />
      <pointLight
        position={[0, 3, 3]}
        intensity={35}
        color="#ffd700"
      />

      <ThreeSparkles
        count={100}
        scale={6}
        size={3}
        color="#ffd700"
      />

      <Float speed={2} rotationIntensity={0.15} floatIntensity={0.3}>
        <Gift3D opened={opened} onOpen={onOpen} />
      </Float>
    </Canvas>
  );
}

export default function GiftReveal({
  onClose,
}: {
  onClose: () => void;
}) {
  const [opened, setOpened] = useState(false);
  const [boxOpened, setBoxOpened] = useState(false);

  const handleOpen = () => {
    if (boxOpened) return;

    setBoxOpened(true);

    setTimeout(() => {
      setOpened(true);
    }, 1100);
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080d1c] px-4 py-16 text-white">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_#38245c55,_transparent_65%)]" />

      {/* Stars */}
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-1 w-1 rounded-full bg-yellow-200"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 23) % 100}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: 2 + (i % 3),
            repeat: Infinity,
          }}
        />
      ))}

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="gift"
            exit={{ scale: 0.3, opacity: 0, rotate: 15 }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* 3D Gift */}
            <motion.div
              className="mb-8 h-[330px] w-[330px] cursor-pointer"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <GiftScene
                opened={boxOpened}
                onOpen={handleOpen}
              />
            </motion.div>

            <motion.h2
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-4 text-center text-3xl font-bold text-yellow-200 md:text-5xl"
            >
              A special gift for you ❤️
            </motion.h2>

            <p className="mb-8 text-center text-gray-300">
              Ichida eng go‘zal xotiralarimiz bor...
            </p>

            <button
              onClick={handleOpen}
              disabled={boxOpened}
              className="flex items-center gap-3 rounded-full bg-gradient-to-r from-yellow-300 to-amber-500 px-9 py-4 font-bold text-black shadow-[0_0_35px_#facc1577] transition hover:scale-110 disabled:opacity-70"
            >
              <Gift size={22} />
              {boxOpened ? "Sovg'a ochilmoqda..." : "Sovg‘ani ochish"}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="memories"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 flex w-full max-w-5xl flex-col items-center"
          >
            {/* X - Bosh sahifaga qaytish */}
            <button
              onClick={onClose}
              className="fixed right-6 top-6 z-50 rounded-full border border-white/20 bg-slate-900/80 p-3 text-white transition hover:rotate-90 hover:bg-red-500"
              aria-label="Bosh sahifaga qaytish"
              title="Bosh sahifaga qaytish"
            >
              <X size={25} />
            </button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="mb-5 flex items-center gap-2 text-3xl text-pink-300"
            >
              <Heart fill="currentColor" />
              <Sparkles className="text-yellow-300" />
              <Heart fill="currentColor" />
            </motion.div>

            <h2 className="mb-3 text-center text-3xl font-bold text-yellow-200 md:text-5xl">
              Our Beautiful Memories
            </h2>

            <p className="mb-8 text-center text-gray-300">
              Har bir surat — unutilmas bir xotira ❤️
            </p>

            {/* Heart-shaped photos */}
            <div className="relative h-[440px] w-full max-w-[550px]">
              {photos.map((photo, index) => (
                <motion.div
                  key={photo}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 100 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: positions[index].x,
                    y: positions[index].y,
                    rotate: positions[index].rotate,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 75,
                    damping: 12,
                    delay: 0.4 + index * 0.25,
                  }}
                  whileHover={{ scale: 1.12, zIndex: 30 }}
                  className="absolute left-1/2 top-1/2 h-36 w-28 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border-[5px] border-white bg-white p-1 shadow-[0_12px_35px_#0009] md:h-44 md:w-36"
                >
                  <img
                    src={photo}
                    alt={`Xotira ${index + 1}`}
                    className="h-full w-full rounded-md object-cover"
                  />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5 }}
              className="mt-5 text-center"
            >
              <p className="text-2xl font-bold text-pink-300">
                Forever Together ❤️
              </p>
              <p className="mt-2 text-gray-400">
                Yangi yilimiz unutilmas xotiralarga boy bo‘lsin!
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
