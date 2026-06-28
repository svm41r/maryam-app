import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Smile } from "lucide-react";
import { ScreenType } from "./types";
import DecoLayer from "./components/DecoLayer";
import MusicPlayer from "./components/MusicPlayer";
import { 
  CoverView, NewsView, FactsView, LetterView, SliderView, 
  ConfessionView, ComplimentsView, PromisesView, WarnView, 
  GameView, GalleryView, MomentsView, FinalView 
} from "./components/SurpriseViews";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  angle: number;
  speed: number;
  delay: number;
  shape?: "circle" | "star" | "rect";
}

const SCREENS: ScreenType[] = [
  "cover",
  "news",
  "facts",
  "letter",
  "slider",
  "confession",
  "compliments",
  "promises",
  "warn",
  "game",
  "gallery",
  "moments",
  "final"
];

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>("cover");
  const [musicPlayTrigger, setMusicPlayTrigger] = useState(false);
  const [heartsList, setHeartsList] = useState<Particle[]>([]);
  const [confettiList, setConfettiList] = useState<Particle[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastId, setToastId] = useState<number>(0);

  // Core trigger controllers
  const triggerHearts = (count: number = 15, x?: number, y?: number) => {
    const startX = x !== undefined ? x : window.innerWidth / 2;
    const startY = y !== undefined ? y : window.innerHeight * 0.6;
    const colors = ["#ff5fa8", "#ff8aa5", "#ffe894", "#a9efd6", "#dac1ff", "#ffc796"];

    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: Date.now() + i + Math.random(),
        x: startX + (Math.random() - 0.5) * 60,
        y: startY + (Math.random() - 0.5) * 20,
        size: 14 + Math.random() * 14,
        color: colors[i % colors.length],
        angle: (Math.random() - 0.5) * 80, // flight angle dispersion
        speed: 80 + Math.random() * 90, // vertical float speed
        delay: Math.random() * 0.15
      });
    }

    setHeartsList((prev) => [...prev, ...newParticles]);

    // Cleanup particles after animation finishes
    setTimeout(() => {
      setHeartsList((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 1800);
  };

  const triggerConfetti = (count: number = 30) => {
    const colors = ["#ff5fa8", "#ffc796", "#ffe894", "#a9efd6", "#b8dcff", "#dac1ff", "#ff8aa5"];
    const shapes: Particle["shape"][] = ["circle", "rect", "star"];

    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: Date.now() + i + Math.random(),
        x: Math.random() * 100, // percentage left
        y: -10, // top offset
        size: 8 + Math.random() * 10,
        color: colors[i % colors.length],
        angle: (Math.random() - 0.5) * 360, // rotational twist
        speed: 120 + Math.random() * 100, // fall speed
        delay: Math.random() * 0.4,
        shape: shapes[i % shapes.length]
      });
    }

    setConfettiList((prev) => [...prev, ...newParticles]);

    setTimeout(() => {
      setConfettiList((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 2500);
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    const id = Date.now();
    setToastId(id);
    setTimeout(() => {
      setToastId((currentId) => {
        if (currentId === id) {
          setToastMessage(null);
        }
        return currentId;
      });
    }, 2800);
  };

  // Screen progression
  const handleNext = () => {
    const currentIdx = SCREENS.indexOf(activeScreen);
    if (currentIdx === 0) {
      setMusicPlayTrigger(true); // Fire background music on cover screen action!
    }
    
    if (currentIdx < SCREENS.length - 1) {
      setActiveScreen(SCREENS[currentIdx + 1]);
    } else {
      // Loop back to start
      setActiveScreen("cover");
      setMusicPlayTrigger(false);
    }
  };

  // Header progress fraction calculation
  const screenIdx = SCREENS.indexOf(activeScreen);
  const progressPct = Math.max(4, Math.round((screenIdx / (SCREENS.length - 1)) * 100));

  const commonProps = {
    onNext: handleNext,
    triggerHearts,
    triggerConfetti,
    triggerToast
  };

  return (
    <main className="relative min-h-[100svh] w-full flex flex-col items-center justify-center p-4 overflow-hidden z-10 selection:bg-pink-100 selection:text-p3">
      {/* Background Ornaments Layer */}
      <DecoLayer />

      {/* Main Container Card */}
      <section 
        className="relative w-full max-w-[490px] min-h-[min(92vh,740px)] rounded-[36px] p-5 md:p-6 bg-white/35 backdrop-blur-2xl border-2 border-glass-border shadow-[0_35px_90px_rgba(104,36,79,0.18)] flex flex-col justify-between overflow-hidden relative z-10"
        aria-label="Applet frame"
      >
        {/* Secondary inner outline frame */}
        <div className="absolute inset-2.5 rounded-[28px] border border-white/30 pointer-events-none z-10" />

        {/* Bouncing bunny mascot */}
        <span className="absolute bottom-3 right-4 text-xl select-none opacity-25 animate-[wiggle_3s_ease-in-out_infinite] pointer-events-none z-10">🐰</span>

        {/* Top bar controls */}
        <header className="flex items-center justify-between gap-4 mb-4 z-20 relative">
          <div className="flex items-center gap-2 bg-white/50 backdrop-blur-md py-1.5 px-3 rounded-full border border-glass-border text-ink2 text-xs font-black select-none">
            <span className="w-2.5 h-2.5 rounded-full bg-a3 animate-[pulse_1.5s_infinite]" />
            Sumair & Maryam 💗
          </div>

          <div className="w-[120px] bg-white/50 border border-glass-border p-1 rounded-full flex items-center justify-start">
            <div className="w-full h-2.5 bg-white/50 rounded-full overflow-hidden p-0.5 shadow-inner">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-p2 via-a1 to-a2 transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </header>

        {/* Active Screen Transition Shell */}
        <div className="flex-1 relative flex flex-col justify-center min-h-[460px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScreen}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.38, ease: [0.2, 0.85, 0.2, 1] }}
              className="flex-1 flex flex-col justify-center h-full w-full"
            >
              {activeScreen === "cover" && <CoverView {...commonProps} />}
              {activeScreen === "news" && <NewsView {...commonProps} />}
              {activeScreen === "facts" && <FactsView {...commonProps} />}
              {activeScreen === "letter" && <LetterView {...commonProps} />}
              {activeScreen === "slider" && <SliderView {...commonProps} />}
              {activeScreen === "confession" && <ConfessionView {...commonProps} />}
              {activeScreen === "compliments" && <ComplimentsView {...commonProps} />}
              {activeScreen === "promises" && <PromisesView {...commonProps} />}
              {activeScreen === "warn" && <WarnView {...commonProps} />}
              {activeScreen === "game" && <GameView {...commonProps} />}
              {activeScreen === "gallery" && <GalleryView {...commonProps} />}
              {activeScreen === "moments" && <MomentsView {...commonProps} />}
              {activeScreen === "final" && <FinalView {...commonProps} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Persistent floating media control badge */}
      <div className="mt-4 relative z-20">
        <MusicPlayer playTrigger={musicPlayTrigger} />
      </div>

      {/* Real-time Custom Heart Shower layer */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-50">
        {heartsList.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 0, scale: 0.4, x: heart.x, y: heart.y }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.4, 1.25, 1.25, 0.6],
              y: heart.y - heart.speed,
              x: heart.x + Math.sin(heart.angle) * 45
            }}
            transition={{ duration: 1.4, delay: heart.delay, ease: "easeOut" }}
            className="absolute rotate-45 rounded-sm"
            style={{
              width: `${heart.size}px`,
              height: `${heart.size}px`,
              backgroundColor: heart.color,
            }}
          >
            {/* Round ears to complete the heart geometry */}
            <div className="absolute top-0 left-[-50%] w-full h-full rounded-full" style={{ backgroundColor: heart.color }} />
            <div className="absolute top-[-50%] left-0 w-full h-full rounded-full" style={{ backgroundColor: heart.color }} />
          </motion.div>
        ))}
      </div>

      {/* Real-time Confetti burst layer */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-50">
        {confettiList.map((c) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: -20, x: `${c.x}vw`, rotate: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              y: window.innerHeight + 40,
              x: `${c.x + (Math.sin(c.angle) * 15)}vw`,
              rotate: c.angle
            }}
            transition={{ duration: 2.2, delay: c.delay, ease: "linear" }}
            className="absolute shadow-sm"
            style={{
              width: `${c.size}px`,
              height: c.shape === "circle" ? `${c.size}px` : `${c.size * 1.5}px`,
              backgroundColor: c.color,
              borderRadius: c.shape === "circle" ? "50%" : "2px",
              clipPath: c.shape === "star" 
                ? "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                : undefined
            }}
          />
        ))}
      </div>

      {/* Custom float toast alerts overlay */}
      <div className="fixed left-1/2 -translate-x-1/2 bottom-[max(24px,env(safe-area-inset-bottom))] z-50 w-[min(calc(100vw-36px),410px)] select-none pointer-events-none">
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ y: 80, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-white/95 backdrop-blur-lg px-5 py-3 rounded-2xl border border-glass-border shadow-xl text-center flex items-center justify-center gap-2.5"
            >
              <Smile className="w-4.5 h-4.5 text-p3 shrink-0" />
              <p className="text-xs font-black text-p3 leading-snug">
                {toastMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
