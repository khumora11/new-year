
import { useTranslation } from "react-i18next";
import ChristmasTree from "./components/ChristmasTree";
import Snowfall from "./components/Snowfall";
import GiftReveal from "./components/GiftReveal";
import GiftBox from "./components/GiftBox";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, Sparkles } from "lucide-react";

function App() {
  const { t, i18n } = useTranslation();

  const [showGift, setShowGift] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);

  if (showGift) {
    return (
      <GiftReveal onClose={() => setShowGift(false)} />
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080d1c] text-white">
      <Snowfall />

      <nav
        data-snow-surface
        className="relative z-10 flex items-center justify-between px-8 py-6"
      >
        <h2 className="text-xl font-bold tracking-[4px] text-amber-300">
          NEW YEAR ✨
        </h2>

        <div className="flex gap-3">
          {["uz", "ru", "en"].map((lang) => (
            <button
              key={lang}
              onClick={() => i18n.changeLanguage(lang)}
              className="rounded-full border border-amber-300 px-4 py-2 transition hover:bg-amber-300 hover:text-black"
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
      </nav>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-6 py-10 md:grid-cols-2">
        <div className="text-center md:text-left">
          <p className="mb-4 tracking-[5px] text-amber-300">
            ✨ 2027 ✨
          </p>

          <h1 className="text-5xl font-bold leading-tight text-amber-200 md:text-7xl">
            {t("title")}
          </h1>

          <p className="mt-6 text-lg text-gray-300">
            {t("subtitle")}
          </p>

          <button
            onClick={() => setShowGreeting(true)}
            className="mt-8 rounded-full bg-amber-300 px-8 py-4 font-semibold text-black transition hover:scale-105"
          >
            🎁 {t("openGreeting")}
          </button>
        </div>

        <ChristmasTree />
      </section>

      <section className="relative z-10 px-6 py-12 text-center">
        <h2 className="mb-4 text-3xl font-bold text-amber-300">
          🎁 {t("giftHint")}
        </h2>

        <GiftBox onOpen={() => setShowGift(true)} />
      </section>

      {/* FULL SCREEN GREETING */}
      <AnimatePresence>
        {showGreeting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-y-auto bg-[#080d1c] px-6 py-16 text-center"
          >
            <Snowfall />

            {/* Til tanlash */}
            <div className="fixed right-20 top-6 z-[110] flex gap-2">
              {["uz", "ru", "en"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => i18n.changeLanguage(lang)}
                  className="rounded-full border border-amber-300 px-3 py-2 text-sm hover:bg-amber-300 hover:text-black"
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Yopish */}
            <button
              onClick={() => setShowGreeting(false)}
              className="fixed right-6 top-6 z-[120] rounded-full border border-amber-300/50 bg-white/10 p-3 text-white transition hover:rotate-90 hover:bg-red-500"
            >
              <X size={26} />
            </button>

            <motion.div
              initial={{ scale: 0.5, y: 80, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ duration: 1, type: "spring" }}
              className="relative z-10 mx-auto max-w-4xl"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="mb-8 text-7xl"
              >
                🎄
              </motion.div>

              <Sparkles className="mx-auto mb-6 text-amber-300" size={40} />

              <h1 className="mb-8 text-4xl font-bold leading-tight text-amber-200 md:text-7xl">
                {t("greetingTitle")}
              </h1>

              <p className="text-lg leading-relaxed text-gray-200 md:text-2xl">
                {t("greetingText")}
              </p>

              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-10"
              >
                <Heart
                  size={55}
                  fill="currentColor"
                  className="mx-auto text-pink-400"
                />
              </motion.div>

              <p className="mt-8 text-xl font-semibold text-amber-300 md:text-2xl">
                {t("greetingSign")}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;
