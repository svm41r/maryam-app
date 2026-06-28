import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, Sparkles, ChevronLeft, ChevronRight, Award, Trophy,
  AlertCircle, Smile, RefreshCw, Send, Loader2, Compass
} from "lucide-react";
import { FactCard, GameRound, MomentItem, PromiseCategory, ScreenType } from "../types";
import { FACT_CARDS, GAME_ROUNDS, IMAGES, LOVE_LETTER_LINES, MOMENTS, PROMISE_CATEGORIES } from "../data";

/* ── HELPERS ── */

// Image loader that falls back gracefully on network or missing file errors
export function ImageWithFallback({ 
  src, 
  fallback, 
  alt = "", 
  className = "", 
  ...props 
}: { 
  src: string; 
  fallback: string; 
  alt?: string; 
  className?: string;
  [key: string]: any;
}) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  return (
    <img
      src={imgSrc}
      onError={() => {
        if (!hasError) {
          setHasError(true);
          setImgSrc(fallback);
        }
      }}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
}

interface CommonProps {
  onNext: () => void;
  triggerHearts: (count?: number, x?: number, y?: number) => void;
  triggerConfetti: (count?: number) => void;
  triggerToast: (msg: string) => void;
}

/* ════════════════════════════════════════
   1. COVER VIEW
════════════════════════════════════════ */
export function CoverView({ onNext, triggerHearts, triggerConfetti }: CommonProps) {
  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerHearts(30, e.clientX, e.clientY);
    triggerConfetti(15);
    onNext();
  };

  return (
    <div className="flex flex-col items-center justify-start py-2 h-full text-center">
      <div className="relative w-full min-h-[250px] md:min-h-[280px] grid place-items-center mb-6">
        {/* Decorative spinning orbits */}
        <div className="absolute w-56 h-56 md:w-64 md:h-64 rounded-full border border-dashed border-pink-300/40 animate-[spin_20s_linear_infinite]" />
        <div className="absolute w-44 h-44 md:w-48 md:h-48 rounded-full border border-dashed border-indigo-200/30 animate-[spin_15s_linear_infinite_reverse]" />

        {/* Main photo with soft organic shape */}
        <div className="relative z-10 w-44 h-44 md:w-48 md:h-48 overflow-hidden rounded-[38%_62%_50%_50%_/_56%_40%_60%_44%] shadow-[0_20px_50px_rgba(233,68,147,0.25)] animate-[pulse_6s_ease-in-out_infinite] border-4 border-white bg-gradient-to-tr from-pink-100 to-indigo-100">
          <ImageWithFallback
            src="660104089_17895009111434601_2008328626148869452_n.jpg"
            fallback={IMAGES.roses}
            alt="Maryam"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Mini polaroid-style photos */}
        <div className="absolute left-[8%] top-[12%] rotate-[-12deg] w-20 h-20 overflow-hidden rounded-2xl border-4 border-white bg-indigo-50 shadow-md">
          <ImageWithFallback
            src="10209668-6D3E-43B9-9810-7736D01FE8DF.JPEG"
            fallback={IMAGES.bunny}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute right-[5%] bottom-[10%] rotate-[10deg] w-22 h-22 overflow-hidden rounded-2xl border-4 border-white bg-pink-50 shadow-md">
          <ImageWithFallback
            src="A99E1CD2-04B7-4281-912B-A861D5AAC681.JPEG"
            fallback={IMAGES.starry}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Orbit Orbs */}
        <span className="absolute left-[12%] bottom-[10%] bg-white/80 p-2.5 rounded-full border border-white/60 shadow-sm animate-bounce text-pink-500 font-bold text-sm">♥</span>
        <span className="absolute right-[15%] top-[8%] bg-white/80 p-3 rounded-full border border-white/60 shadow-sm animate-bounce [animation-delay:0.8s] text-pink-500 font-bold text-lg">♥</span>
        <span className="absolute right-[35%] bottom-[4%] bg-white/80 p-2 rounded-full border border-white/60 shadow-sm animate-bounce [animation-delay:1.5s] text-amber-400 font-bold text-xs">✦</span>
      </div>

      <div className="flex flex-col gap-3 px-2">
        <h1 className="font-baloo font-bold text-3xl md:text-4xl text-ink leading-tight">
          Made entirely<br />for <span className="text-p3 italic">Maryam.</span>
        </h1>
        <p className="text-ink2 font-bold text-sm md:text-base max-w-[32ch] mx-auto leading-relaxed">
          Romantic. Funny. A little unhinged.<br />Created with love by <span className="text-p3">Sumair</span>. 🌸
        </p>

        <button
          onClick={handleOpen}
          className="mt-6 font-baloo font-bold text-lg text-white bg-gradient-to-r from-pink-400 to-p3 hover:from-pink-500 hover:to-p3 transition-all duration-300 py-3.5 px-8 rounded-2xl shadow-[0_12px_36px_rgba(233,68,147,0.35)] active:scale-95 cursor-pointer max-w-[270px] mx-auto w-full"
          id="open_surprise_btn"
        >
          Open your surprise 🎀
        </button>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   2. BREAKING NEWS VIEW
════════════════════════════════════════ */
export function NewsView({ onNext, triggerHearts }: CommonProps) {
  return (
    <div className="flex flex-col gap-4 w-full h-full">
      <span className="self-center bg-white/60 px-3 py-1 rounded-full border border-glass-border text-p3 font-extrabold text-[11px] tracking-widest uppercase">📺 Breaking News</span>
      
      {/* Retro-futuristic dark TV display */}
      <div className="relative flex-1 min-h-[220px] rounded-[24px] overflow-hidden bg-gradient-to-br from-slate-900 to-indigo-950 border border-glass-border/30 shadow-2xl flex flex-col items-center justify-center p-6 gap-3">
        {/* Retro scanlines overlay */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.015)_2px,rgba(255,255,255,0.015)_4px)] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-20 bg-radial-gradient(ellipse,rgba(233,68,147,0.2),transparent_70%) pointer-events-none" />
        
        <div className="absolute top-4 left-4 z-10 flex gap-2 items-center bg-red-600 px-2.5 py-1 rounded-full text-white font-black text-[10px] tracking-wider animate-pulse">
          <span className="w-2 h-2 rounded-full bg-white" />
          LIVE
        </div>

        <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-white/30 shadow-[0_0_20px_rgba(255,100,180,0.3)] animate-pulse">
          <ImageWithFallback
            src="660104089_17895009111434601_2008328626148869452_n.jpg"
            fallback={IMAGES.roses}
            className="w-full h-full object-cover"
          />
        </div>

        <p className="font-serif font-black text-white text-center text-lg md:text-xl leading-snug tracking-wide z-10">
          LOCAL PERSON <span className="text-amber-200">MARYAM</span> OFFICIALLY CONFIRMED AS THE BEST PERSON TO EXIST
        </p>
        <p className="text-white/60 font-bold text-center text-xs max-w-[32ch] leading-relaxed z-10">
          Experts say results are "not even close." The entire competition failed to show up.
        </p>
      </div>

      {/* Interactive marquee news ticker */}
      <div className="rounded-xl bg-red-500/90 py-2.5 overflow-hidden shadow-inner select-none">
        <div className="flex gap-12 whitespace-nowrap animate-[marquee_18s_linear_infinite] text-white text-[11px] font-black uppercase">
          <span>🔴 Maryam appreciation levels at an all-time high</span>
          <span>🔴 Scientists baffled by how cute she is</span>
          <span>🔴 Local love meter breaks all historic world records</span>
          <span>🔴 Maryam's smile officially declared a national treasure</span>
          <span>🔴 Experts confirm: she is the absolute main character</span>
        </div>
      </div>

      <button
        onClick={() => {
          triggerHearts(8);
          onNext();
        }}
        className="font-baloo font-bold text-white bg-gradient-to-r from-pink-400 to-p3 hover:from-pink-500 hover:to-p3 transition-all duration-300 py-3 px-8 rounded-2xl shadow-md active:scale-95 cursor-pointer max-w-[270px] mx-auto w-full text-center"
      >
        What else? 👀
      </button>
    </div>
  );
}

/* ════════════════════════════════════════
   3. FUN FACTS VIEW
════════════════════════════════════════ */
export function FactsView({ onNext, triggerHearts, triggerConfetti }: CommonProps) {
  const [factIdx, setFactIdx] = useState(0);

  const nextFact = () => {
    setFactIdx((prev) => (prev + 1) % FACT_CARDS.length);
  };

  const prevFact = () => {
    setFactIdx((prev) => (prev - 1 + FACT_CARDS.length) % FACT_CARDS.length);
  };

  return (
    <div className="flex flex-col gap-4 w-full h-full justify-between">
      <div className="flex flex-col gap-1 items-center text-center">
        <span className="bg-white/60 px-3 py-1 rounded-full border border-glass-border text-p3 font-extrabold text-[11px] tracking-widest uppercase">✨ Scientifically Verified</span>
        <h2 className="font-baloo font-bold text-2xl text-ink leading-none">Fun facts about Maryam</h2>
        <p className="text-ink2/70 font-semibold text-xs">Mostly proven by Sumair's lab tests.</p>
      </div>

      {/* Card Carousel */}
      <div className="relative flex-1 min-h-[180px] my-4 grid place-items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={factIdx}
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute inset-0 bg-white/50 backdrop-blur-md border border-glass-border shadow-md rounded-[22px] p-6 flex flex-col gap-3 items-center justify-center text-center"
          >
            <span className="text-4xl drop-shadow-sm select-none">{FACT_CARDS[factIdx].emoji}</span>
            <p className="font-baloo font-bold text-lg md:text-xl text-ink leading-snug">
              "{FACT_CARDS[factIdx].title}"
            </p>
            <p className="text-ink2 font-medium text-xs md:text-sm max-w-[28ch]">
              {FACT_CARDS[factIdx].sub}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Carousel Nav */}
      <div className="flex items-center justify-between w-full px-2">
        <button
          onClick={prevFact}
          className="w-10 h-10 rounded-full bg-white/65 border border-white/80 flex items-center justify-center hover:scale-110 active:scale-95 shadow-sm text-p3"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-1.5 items-center">
          {FACT_CARDS.map((_, i) => (
            <span
              key={i}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === factIdx ? "w-6 bg-p3" : "w-2.5 bg-pink-300/30"
              }`}
            />
          ))}
        </div>
        <button
          onClick={nextFact}
          className="w-10 h-10 rounded-full bg-white/65 border border-white/80 flex items-center justify-center hover:scale-110 active:scale-95 shadow-sm text-p3"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <button
        onClick={() => {
          triggerHearts(12);
          triggerConfetti(6);
          onNext();
        }}
        className="font-baloo font-bold text-white bg-gradient-to-r from-pink-400 to-p3 hover:from-pink-500 hover:to-p3 transition-all duration-300 py-3 px-8 rounded-2xl shadow-md active:scale-95 cursor-pointer max-w-[270px] mx-auto w-full text-center"
      >
        Keep going 💕
      </button>
    </div>
  );
}

/* ════════════════════════════════════════
   4. LOVE LETTER VIEW
════════════════════════════════════════ */
export function LetterView({ onNext, triggerHearts, triggerConfetti }: CommonProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineText, setCurrentLineText] = useState("");
  const [currentLineIdx, setCurrentLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [typingComplete, setTypingComplete] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (currentLineIdx >= LOVE_LETTER_LINES.length) {
      setTypingComplete(true);
      return;
    }

    const fullLineText = LOVE_LETTER_LINES[currentLineIdx];

    if (fullLineText === "") {
      // Empty line - pause briefly and advance immediately
      const timer = setTimeout(() => {
        setDisplayedLines((prev) => [...prev, ""]);
        setCurrentLineIdx((prev) => prev + 1);
        setCharIdx(0);
      }, 250);
      return () => clearTimeout(timer);
    }

    if (charIdx < fullLineText.length) {
      const isSpace = fullLineText[charIdx] === " ";
      const timer = setTimeout(() => {
        setCurrentLineText((prev) => prev + fullLineText[charIdx]);
        setCharIdx((prev) => prev + 1);
      }, isSpace ? 35 : 20);
      return () => clearTimeout(timer);
    } else {
      // Finished line
      const timer = setTimeout(() => {
        setDisplayedLines((prev) => [...prev, fullLineText]);
        setCurrentLineText("");
        setCurrentLineIdx((prev) => prev + 1);
        setCharIdx(0);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [currentLineIdx, charIdx]);

  // Auto-scroll as text prints
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [displayedLines, currentLineText]);

  return (
    <div className="flex flex-col gap-4 w-full h-full justify-between">
      <span className="self-center bg-white/60 px-3 py-1 rounded-full border border-glass-border text-p3 font-extrabold text-[11px] tracking-widest uppercase">💌 Letter for Maryam</span>
      
      {/* Notebook ruled paper visual */}
      <div className="flex-1 min-h-[260px] rounded-2xl p-4 bg-orange-50/90 backdrop-blur-md border border-white/80 shadow-md relative overflow-hidden flex flex-col justify-between">
        {/* Margin rule line */}
        <div className="absolute top-0 bottom-0 left-[48px] border-l border-pink-300/20 pointer-events-none" />
        
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto pr-1 flex flex-col gap-1.5 scroll-smooth"
        >
          {displayedLines.map((line, idx) => (
            <div key={idx} className="flex items-baseline min-h-[22px] border-b border-pink-200/10">
              <span className="w-8 text-right pr-3 select-none text-[10px] font-bold text-pink-300/40">
                {idx + 1}
              </span>
              <span className="text-ink font-bold text-[13px] md:text-sm leading-relaxed">
                {line}
              </span>
            </div>
          ))}
          {!typingComplete && (
            <div className="flex items-baseline min-h-[22px]">
              <span className="w-8 text-right pr-3 select-none text-[10px] font-bold text-pink-300/40">
                {displayedLines.length + 1}
              </span>
              <span className="text-ink font-bold text-[13px] md:text-sm leading-relaxed">
                {currentLineText}
                <span className="inline-block w-1.5 h-4 bg-p3 animate-[pulse_0.6s_infinite] ml-0.5" />
              </span>
            </div>
          )}
        </div>

        <div className="text-right text-[11px] font-black text-ink2 mt-3 select-none">
          — Sumair, with all his heart 🌸
        </div>
      </div>

      <AnimatePresence>
        {typingComplete && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => {
              triggerHearts(12);
              triggerConfetti(8);
              onNext();
            }}
            className="font-baloo font-bold text-white bg-gradient-to-r from-pink-400 to-p3 hover:from-pink-500 hover:to-p3 transition-all duration-300 py-3 px-8 rounded-2xl shadow-md active:scale-95 cursor-pointer max-w-[270px] mx-auto w-full text-center"
          >
            That's sweet 🥹
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ════════════════════════════════════════
   5. OBNXIOUS LOVE SLIDER (QUIZ)
════════════════════════════════════════ */
export function SliderView({ onNext, triggerHearts, triggerConfetti, triggerToast }: CommonProps) {
  const [loveValue, setLoveValue] = useState(5);
  
  const REACTIONS = [
    { v: 0, t: "😐 Interesting choice. Entirely wrong, but bold." },
    { v: 1, t: "🤨 A 1? The slider mechanism is clearly experiencing mechanical failures." },
    { v: 2, t: "😒 Bold of you to even let the cursor hover over 2." },
    { v: 3, t: "🫤 The Love Tribunal is heavily judging you right now." },
    { v: 4, t: "🙄 We both know that's mathematically incorrect." },
    { v: 5, t: "😅 Right in the middle of being completely wrong." },
    { v: 6, t: "🌸 Warmer... but still legally invalid." },
    { v: 7, t: "💕 Getting much closer. Hint: The answer is 10." },
    { v: 8, t: "✨ Almost! Just one tiny push to the right." },
    { v: 9, t: "🎀 SO CLOSE. Just give it one last nudge, Maryam." },
    { v: 10, t: "💗 CORRECT. 10/10. Scientifically proven, eternal devotion! 🎉" }
  ];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseInt(e.target.value);
    setLoveValue(v);
    if (v === 10) {
      triggerConfetti(15);
      triggerHearts(10);
    }
  };

  const handleSliderRelease = () => {
    if (loveValue < 10) {
      triggerToast("It always ends at 10. You know this is a pink law! 💅");
      // Auto-rebound to 10
      setTimeout(() => {
        setLoveValue(10);
        triggerConfetti(15);
        triggerHearts(12);
      }, 550);
    }
  };

  const currentReaction = REACTIONS.find((r) => r.v === loveValue)?.t || REACTIONS[5].t;

  return (
    <div className="flex flex-col gap-4 w-full h-full justify-between">
      <span className="self-center bg-white/60 px-3 py-1 rounded-full border border-glass-border text-p3 font-extrabold text-[11px] tracking-widest uppercase">🎯 Important Quiz</span>
      
      <div className="flex-1 flex flex-col justify-center gap-6 w-full py-2">
        <p className="font-serif font-black text-center text-xl md:text-2xl text-ink leading-snug">
          On a scale of 0 to 10, how much do you love Sumair?
        </p>

        <div className="flex flex-col gap-3">
          <div className="flex justify-between text-[11px] font-black text-ink2">
            <span>0 — not at all</span>
            <span>10 — obsessed</span>
          </div>

          <input
            type="range"
            min="0"
            max="10"
            value={loveValue}
            onChange={handleSliderChange}
            onMouseUp={handleSliderRelease}
            onTouchEnd={handleSliderRelease}
            className="w-full h-5 appearance-none rounded-full outline-none bg-pink-100 cursor-grab active:cursor-grabbing border border-pink-200 shadow-inner"
            style={{
              background: `linear-gradient(90deg, #ff79b4 ${loveValue * 10}%, #ffeef5 ${loveValue * 10}%)`
            }}
          />

          <div className="font-baloo font-black text-4xl text-center text-p3 drop-shadow-sm select-none">
            {loveValue}
          </div>
        </div>

        {/* Reaction message box */}
        <div className="rounded-2xl bg-white/50 border border-white/80 p-4 min-h-[64px] flex items-center justify-center shadow-sm">
          <p className="font-baloo text-center text-sm md:text-base text-p3 leading-tight font-bold">
            {currentReaction}
          </p>
        </div>
      </div>

      <button
        onClick={() => {
          // Force value to 10 on submit
          setLoveValue(10);
          triggerHearts(12);
          triggerConfetti(10);
          onNext();
        }}
        className="font-baloo font-bold text-white bg-gradient-to-r from-pink-400 to-p3 hover:from-pink-500 hover:to-p3 transition-all duration-300 py-3 px-8 rounded-2xl shadow-md active:scale-95 cursor-pointer max-w-[270px] mx-auto w-full text-center"
      >
        Next 💫
      </button>
    </div>
  );
}

/* ════════════════════════════════════════
   6. WHY YOU'RE MY FAVOURITE (CONFESSION)
════════════════════════════════════════ */
export function ConfessionView({ onNext, triggerHearts }: CommonProps) {
  const [bouncedPills, setBouncedPills] = useState<Record<string, boolean>>({});

  const pills = [
    "Your laugh 😄", "Your giant brain 🧠", "The way you care 🌸",
    "Your general vibe ✨", "Your warm heart ♥", "How beautiful you are 👑"
  ];

  const handlePillClick = (pill: string) => {
    triggerHearts(5);
    setBouncedPills(prev => ({ ...prev, [pill]: true }));
    setTimeout(() => {
      setBouncedPills(prev => ({ ...prev, [pill]: false }));
    }, 500);
  };

  return (
    <div className="flex flex-col gap-4 w-full h-full justify-between text-center">
      <span className="self-center bg-white/60 px-3 py-1 rounded-full border border-glass-border text-p3 font-extrabold text-[11px] tracking-widest uppercase">💗 Absolute Truths</span>
      
      <div className="flex-1 flex flex-col justify-center items-center gap-4">
        <div className="relative w-36 h-36 rounded-2xl overflow-hidden border-4 border-white shadow-lg animate-[pulse_4s_ease-in-out_infinite] rotate-[-2deg]">
          <ImageWithFallback
            src="Gemini_Generated_Image_cwlojocwlojocwlo.png"
            fallback={IMAGES.bunny}
            className="w-full h-full object-cover"
          />
        </div>

        <p className="font-serif font-black text-xl md:text-2xl text-ink leading-tight">
          Why you're my favorite human.
        </p>

        <p className="text-ink2 font-semibold text-xs md:text-sm max-w-[28ch] leading-relaxed">
          No long complicated essay needed. You are simply the most gorgeous, sweet, and comforting presence. Tapping them triggers love:
        </p>

        {/* Compliment tag clouds */}
        <div className="flex flex-wrap gap-2 justify-center mt-2 max-w-[90%]">
          {pills.map((pill) => (
            <motion.button
              key={pill}
              onClick={() => handlePillClick(pill)}
              animate={bouncedPills[pill] ? { scale: [1, 1.25, 1], rotate: [0, 8, -8, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="px-3 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/90 text-[11px] md:text-xs font-black text-p3 shadow-sm hover:bg-pink-50 hover:border-pink-300 cursor-pointer select-none"
            >
              {pill}
            </motion.button>
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          triggerHearts(10);
          onNext();
        }}
        className="font-baloo font-bold text-white bg-gradient-to-r from-pink-400 to-p3 hover:from-pink-500 hover:to-p3 transition-all duration-300 py-3 px-8 rounded-2xl shadow-md active:scale-95 cursor-pointer max-w-[270px] mx-auto w-full text-center"
      >
        Compliment machine 🪄
      </button>
    </div>
  );
}

/* ════════════════════════════════════════
   7. NEW: COMPLIMENTS VIEW (GEMINI DRIVEN)
════════════════════════════════════════ */
export function ComplimentsView({ onNext, triggerHearts, triggerConfetti, triggerToast }: CommonProps) {
  const [selectedMood, setSelectedMood] = useState<string>("ordinary");
  const [compliment, setCompliment] = useState<string>(
    "Choose how you are feeling right now, and let's whip up a custom sweet note from Sumair! 🪄"
  );
  const [isLoading, setIsLoading] = useState(false);
  const [typedCompliment, setTypedCompliment] = useState("");

  const moods = [
    { id: "ordinary", label: "Just Me 🌸", query: "ordinary, just happy to be here" },
    { id: "tired", label: "Tired 🛌", query: "exhausted, tired, sleepy, after a busy long day" },
    { id: "down", label: "Slightly Sad 🥺", query: "sad, overwhelmed, down, needing a warm virtual hug" },
    { id: "playful", label: "Playful 🐰", query: "playful, funny, wanting to giggle" },
    { id: "studious", label: "Studious 📚", query: "hardworking, studying, working hard" }
  ];

  // Compliment typing animation
  useEffect(() => {
    setTypedCompliment("");
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < compliment.length) {
        setTypedCompliment((prev) => prev + compliment[idx]);
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 15);
    return () => clearInterval(interval);
  }, [compliment]);

  const generateCompliment = async () => {
    setIsLoading(true);
    triggerHearts(8);
    const chosenMood = moods.find(m => m.id === selectedMood)?.query || "happy";

    try {
      const response = await fetch("/api/compliment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood: chosenMood }),
      });
      const data = await response.json();
      setCompliment(data.compliment);
      if (data.source === "gemini") {
        triggerConfetti(8);
      }
    } catch (err) {
      console.error(err);
      triggerToast("Love wires crossed! Here is an extra sweet local compliment.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full h-full justify-between">
      <div className="flex flex-col gap-1 items-center text-center">
        <span className="bg-white/60 px-3 py-1 rounded-full border border-glass-border text-p3 font-extrabold text-[11px] tracking-widest uppercase">🪄 Dynamic Comfort</span>
        <h2 className="font-baloo font-bold text-2xl text-ink leading-none">Compliments from Sumair</h2>
        <p className="text-ink2/70 font-semibold text-xs">How is Maryam feeling right now?</p>
      </div>

      {/* Mood Selector pills */}
      <div className="flex flex-wrap gap-1.5 justify-center py-1">
        {moods.map((m) => (
          <button
            key={m.id}
            onClick={() => setSelectedMood(m.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all duration-300 cursor-pointer ${
              selectedMood === m.id
                ? "bg-p3 border-p3 text-white shadow-sm scale-105"
                : "bg-white/50 border-white/80 text-ink2 hover:bg-white/70"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Love Scroll Display */}
      <div className="flex-1 min-h-[160px] max-h-[220px] rounded-2xl bg-pink-50/50 backdrop-blur-md border border-white/80 p-5 flex items-center justify-center relative overflow-hidden shadow-sm">
        <div className="absolute top-2 left-2 text-xl text-p3/20 opacity-50 select-none">“</div>
        <div className="absolute bottom-2 right-2 text-xl text-p3/20 opacity-50 select-none">”</div>
        
        {isLoading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="w-8 h-8 text-p3 animate-spin" />
            <p className="text-xs font-bold text-pink-500 animate-pulse">Sumair is thinking of something sweet...</p>
          </div>
        ) : (
          <p className="text-sm md:text-base font-baloo font-bold text-center text-p3 leading-relaxed max-w-[90%]">
            {typedCompliment}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2 items-center w-full">
        <button
          onClick={generateCompliment}
          disabled={isLoading}
          className="flex items-center justify-center gap-2 font-baloo font-bold text-white bg-gradient-to-r from-pink-400 to-p3 hover:from-pink-500 hover:to-p3 transition-all duration-300 py-3 px-6 rounded-2xl shadow-md active:scale-95 cursor-pointer max-w-[270px] mx-auto w-full text-center disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4" />
          Generate Sweet Compliment 🪄
        </button>

        <button
          onClick={() => {
            triggerHearts(10);
            onNext();
          }}
          className="text-xs font-black text-ink2 hover:text-p3 underline cursor-pointer mt-1"
        >
          Skip to vows →
        </button>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   8. NEW: PROMISES VIEW (GEMINI DRIVEN)
════════════════════════════════════════ */
export function PromisesView({ onNext, triggerHearts, triggerConfetti, triggerToast }: CommonProps) {
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [promiseText, setPromiseText] = useState("");
  const [typedPromise, setTypedPromise] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Typewriter effect for promises
  useEffect(() => {
    setTypedPromise("");
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < promiseText.length) {
        setTypedPromise((prev) => prev + promiseText[idx]);
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 15);
    return () => clearInterval(interval);
  }, [promiseText]);

  const selectCategory = async (catId: string) => {
    setSelectedCat(catId);
    setIsLoading(true);
    triggerHearts(8);

    try {
      const response = await fetch("/api/promise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: catId }),
      });
      const data = await response.json();
      setPromiseText(data.promise);
      if (data.source === "gemini") {
        triggerConfetti(10);
      }
    } catch (err) {
      console.error(err);
      triggerToast("Vow delivery delayed! Here is an extra romantic fallback vow.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full h-full justify-between">
      <div className="flex flex-col gap-1 items-center text-center">
        <span className="bg-white/60 px-3 py-1 rounded-full border border-glass-border text-p3 font-extrabold text-[11px] tracking-widest uppercase">💒 Sacred Vows</span>
        <h2 className="font-baloo font-bold text-2xl text-ink leading-none">Sumair's Promise Board</h2>
        <p className="text-ink2/70 font-semibold text-xs">Tap a scroll to reveal Sumair's vow for that moment:</p>
      </div>

      {!selectedCat ? (
        /* Promise board selection list */
        <div className="flex-1 grid grid-cols-2 gap-2.5 py-1">
          {PROMISE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => selectCategory(cat.id)}
              className="p-3 rounded-2xl bg-white/50 backdrop-blur-md border border-white/80 hover:bg-white/80 shadow-sm flex flex-col justify-center items-center text-center gap-1.5 hover:scale-[1.03] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span className="text-3xl select-none">{cat.emoji}</span>
              <p className="font-baloo font-bold text-xs text-ink leading-tight">{cat.label}</p>
              <p className="text-[9px] text-ink2/60 leading-tight font-semibold">{cat.subtitle}</p>
            </button>
          ))}
        </div>
      ) : (
        /* Wax sealed letter display */
        <div className="flex-1 flex flex-col gap-4 justify-center items-center">
          <div className="w-full relative rounded-2xl bg-[#fdfaf2] border-2 border-[#f3e7cb] p-5 shadow-lg min-h-[160px] flex items-center justify-center overflow-hidden">
            {/* Wax seal watermark */}
            <div className="absolute right-3 bottom-3 text-red-100 select-none pointer-events-none scale-150 opacity-40">
              <Compass className="w-16 h-16" />
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="w-8 h-8 text-amber-600 animate-spin" />
                <p className="text-xs font-bold text-amber-700 animate-pulse">Sumair is sealing the promise...</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2 text-center w-full">
                <p className="text-xs font-black tracking-widest text-amber-700 uppercase">
                  {PROMISE_CATEGORIES.find(c => c.id === selectedCat)?.label}
                </p>
                <p className="text-sm md:text-base font-serif font-bold italic text-ink leading-relaxed px-4">
                  "{typedPromise}"
                </p>
                <p className="text-[10px] font-black text-amber-800/60 mt-2 select-none">— Sealed with love by Sumair 💌</p>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              setSelectedCat(null);
              setPromiseText("");
            }}
            disabled={isLoading}
            className="flex items-center gap-1 text-xs font-black text-amber-700 hover:text-amber-800 underline cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className="w-3 h-3" />
            Reveal another promise
          </button>
        </div>
      )}

      <button
        onClick={() => {
          triggerHearts(12);
          onNext();
        }}
        className="font-baloo font-bold text-white bg-gradient-to-r from-pink-400 to-p3 hover:from-pink-500 hover:to-p3 transition-all duration-300 py-3 px-8 rounded-2xl shadow-md active:scale-95 cursor-pointer max-w-[270px] mx-auto w-full text-center"
      >
        Let's play the game 🕹️
      </button>
    </div>
  );
}

/* ════════════════════════════════════════
   9. GAME WARNING VIEW
════════════════════════════════════════ */
export function WarnView({ onNext, triggerHearts }: CommonProps) {
  return (
    <div className="flex flex-col gap-4 w-full h-full justify-between">
      <span className="self-center bg-white/60 px-3 py-1 rounded-full border border-glass-border text-p3 font-extrabold text-[11px] tracking-widest uppercase">🎮 Arcade Level</span>
      
      <div className="flex-1 flex flex-col justify-center items-center text-center gap-5">
        <div className="text-5xl animate-[pulse_1.5s_infinite] select-none">🕹️</div>
        
        <h2 className="font-baloo font-bold text-2xl md:text-3xl text-ink leading-none">
          Time for the <span className="text-p3">Unfair Game</span>
        </h2>
        
        <p className="text-ink2 font-semibold text-xs md:text-sm max-w-[32ch] leading-relaxed">
          You didn't think this was just a simple scrolling website, did you? Brace yourself for these pink laws:
        </p>

        <div className="grid gap-2 w-full text-left">
          <div className="flex gap-3 items-center p-2.5 rounded-xl bg-white/50 border border-white/80">
            <span className="text-xl select-none">💗</span>
            <div className="flex flex-col">
              <span className="text-xs font-black text-ink leading-tight">7 rounds</span>
              <span className="text-[10px] text-ink2 leading-tight">Each with a highly obvious and sweet correct answer.</span>
            </div>
          </div>
          <div className="flex gap-3 items-center p-2.5 rounded-xl bg-white/50 border border-white/80">
            <span className="text-xl select-none">🏃</span>
            <div className="flex flex-col">
              <span className="text-xs font-black text-ink leading-tight">Escape Artist button</span>
              <span className="text-[10px] text-ink2 leading-tight">The No button knows it is wrong and will actively fly away.</span>
            </div>
          </div>
          <div className="flex gap-3 items-center p-2.5 rounded-xl bg-white/50 border border-white/80">
            <span className="text-xl select-none">👑</span>
            <div className="flex flex-col">
              <span className="text-xs font-black text-ink leading-tight">Zero-loss policy</span>
              <span className="text-[10px] text-ink2 leading-tight">Maryam always wins. This is constitutional legislation.</span>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          triggerHearts(15);
          onNext();
        }}
        className="font-baloo font-bold text-white bg-gradient-to-r from-pink-400 to-p3 hover:from-pink-500 hover:to-p3 transition-all duration-300 py-3 px-8 rounded-2xl shadow-md active:scale-95 cursor-pointer max-w-[270px] mx-auto w-full text-center"
      >
        Let's go 🎮
      </button>
    </div>
  );
}

/* ════════════════════════════════════════
   10. GAME VIEW (ESCAPE BUTTON ENGINE)
════════════════════════════════════════ */
export function GameView({ onNext, triggerHearts, triggerConfetti, triggerToast }: CommonProps) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [noAttempts, setNoAttempts] = useState(0);
  const [noPosition, setNoPosition] = useState<{ left: string; top: string; rotate: string }>({
    left: "auto",
    top: "auto",
    rotate: "0deg"
  });
  const [isEscaped, setIsEscaped] = useState(false);
  const playAreaRef = useRef<HTMLDivElement | null>(null);

  const currentRound = GAME_ROUNDS[roundIdx];

  const NO_LABELS = [
    "Wait...", "Not that!", "Oops!", "Try Yes!", "Too slow!", "Secret Yes", "Panicking!"
  ];

  const handleYes = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerHearts(20, e.clientX, e.clientY);
    triggerConfetti(8);
    
    if (roundIdx < GAME_ROUNDS.length - 1) {
      // Advance round
      setRoundIdx(prev => prev + 1);
      setNoAttempts(0);
      setIsEscaped(false);
      setNoPosition({ left: "auto", top: "auto", rotate: "0deg" });
    } else {
      // Completed game
      triggerConfetti(25);
      onNext();
    }
  };

  const handleNoEscape = () => {
    if (roundIdx === 0) {
      // First round let them tap No once, but toast
      setNoAttempts(prev => prev + 1);
      triggerToast(currentRound.toast);
      setIsEscaped(true);
      return;
    }

    setNoAttempts(prev => {
      const next = prev + 1;
      triggerToast(currentRound.toast);
      
      // Auto-click Yes if she struggles 4 times
      if (next >= 4) {
        triggerToast("Love wins! Selecting Yes automatically for you. 🥰");
        setTimeout(() => {
          const yesBtn = document.getElementById("yesBtn");
          if (yesBtn) yesBtn.click();
        }, 1000);
      }
      return next;
    });

    triggerHearts(4);

    // Escape button coordinates logic
    if (playAreaRef.current) {
      const rect = playAreaRef.current.getBoundingClientRect();
      const randomX = Math.random() * (rect.width - 100);
      const randomY = Math.random() * (rect.height - 60);
      const randomRotate = (Math.random() - 0.5) * 15;

      setNoPosition({
        left: `${randomX}px`,
        top: `${randomY}px`,
        rotate: `${randomRotate}deg`
      });
      setIsEscaped(true);
    }
  };

  const pct = Math.max(12, Math.round(((roundIdx) / GAME_ROUNDS.length) * 100));

  return (
    <div className="flex flex-col gap-3 w-full h-full justify-between">
      <article className="flex-1 flex flex-col justify-between gap-3 relative">
        <div className="flex flex-col gap-1 items-center text-center">
          <span className="bg-white/60 px-3 py-1 rounded-full border border-glass-border text-p3 font-extrabold text-[11px] tracking-widest uppercase">
            Round {roundIdx + 1} of {GAME_ROUNDS.length}
          </span>
          <div className="min-h-[50px] flex items-center justify-center">
            <h2 className="font-baloo font-bold text-xl md:text-2xl text-ink leading-tight">
              {currentRound.q}
            </h2>
          </div>
        </div>

        {/* Play game board area */}
        <div 
          ref={playAreaRef}
          className="flex-1 min-h-[140px] rounded-2xl bg-pink-50/40 backdrop-blur-md border border-white/60 relative overflow-hidden flex flex-col justify-center items-center"
        >
          {/* Circular decorations rotating */}
          <div className="absolute inset-0 pointer-events-none select-none opacity-20 flex justify-center items-center">
            <div className="w-40 h-40 rounded-full border-2 border-dashed border-p2 animate-spin" />
          </div>

          <div className="relative max-w-[80%] p-4 bg-white/80 rounded-2xl border border-white shadow-sm text-center z-10 select-none">
            <p className="text-ink2 font-bold text-[11px] md:text-xs leading-relaxed">
              {currentRound.note}
            </p>
          </div>
        </div>

        {/* Dynamic sweetness meter */}
        <div className="rounded-xl bg-white/40 border border-white/70 p-2.5 flex flex-col gap-1">
          <div className="flex justify-between text-[10px] font-black uppercase text-ink2">
            <span>Sweetness meter</span>
            <span>{pct}%</span>
          </div>
          <div className="h-4 bg-white/60 rounded-full overflow-hidden shadow-inner p-0.5">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-a3 via-a2 via-p2 to-a5 bg-[size:300%_100%] animate-[shimmer_3s_linear_infinite]"
              style={{ width: `${pct}%`, transition: "width 0.5s ease" }}
            />
          </div>
        </div>

        {/* Dual button choices */}
        <div className="relative h-14 w-full flex gap-3 select-none">
          <button
            id="yesBtn"
            onClick={handleYes}
            className="flex-1 font-baloo font-bold text-white bg-gradient-to-r from-pink-400 to-p3 hover:from-pink-500 hover:to-p3 transition-all duration-200 rounded-xl shadow-md cursor-pointer flex items-center justify-center text-sm md:text-base"
          >
            {currentRound.yes}
          </button>

          <button
            id="noBtn"
            onClick={handleNoEscape}
            onMouseEnter={() => {
              if (roundIdx > 0) handleNoEscape();
            }}
            className={`font-baloo font-bold text-ink2 bg-sky-100 border border-sky-300 transition-all rounded-xl cursor-pointer flex items-center justify-center text-xs md:text-sm ${
              isEscaped && roundIdx > 0 ? "absolute w-[48%]" : "flex-1"
            }`}
            style={isEscaped && roundIdx > 0 ? {
              left: noPosition.left,
              top: noPosition.top,
              transform: `rotate(${noPosition.rotate})`
            } : {}}
          >
            {noAttempts > 0 ? NO_LABELS[(noAttempts + roundIdx) % NO_LABELS.length] : currentRound.no}
          </button>
        </div>
      </article>
    </div>
  );
}

/* ════════════════════════════════════════
   11. POCKET GALLERY VIEW
════════════════════════════════════════ */
export function GalleryView({ onNext, triggerHearts, triggerConfetti }: CommonProps) {
  return (
    <div className="flex flex-col gap-3 w-full h-full justify-between">
      <div className="flex flex-col gap-1 items-center text-center">
        <span className="bg-white/60 px-3 py-1 rounded-full border border-glass-border text-p3 font-extrabold text-[11px] tracking-widest uppercase">✨ Pocket Gallery</span>
        <h2 className="font-baloo font-bold text-2xl text-ink leading-none">Maryam's visual index</h2>
        <p className="text-ink2/70 font-semibold text-xs">A small showcase of gorgeousness.</p>
      </div>

      {/* Grid gallery */}
      <div className="flex-1 grid grid-cols-2 gap-2.5 my-1">
        <div className="relative rounded-2xl overflow-hidden shadow-md bg-pink-100 col-span-1 row-span-2 group">
          <ImageWithFallback
            src="Gemini_Generated_Image_cwlojocwlojocwlo.png"
            fallback={IMAGES.roses}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute bottom-2 left-2 right-2 bg-white/80 backdrop-blur-md py-1.5 px-2 rounded-xl text-[10px] font-black text-p3 text-center">
            main character ✨
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-md bg-indigo-50 group min-h-[100px]">
          {/* Render local clip or beautiful lofi image fallback */}
          <video 
            src="0b2c88a35a364e2fa9a17ebe722243df.MOV" 
            muted 
            loop 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover"
            onError={(e) => {
              // Hide video and show static fallback image
              const target = e.currentTarget;
              target.style.display = "none";
              const img = target.nextElementSibling as HTMLImageElement;
              if (img) img.style.display = "block";
            }}
          />
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=400"
            fallback={IMAGES.bunny}
            className="w-full h-full object-cover absolute inset-0 hidden"
          />
          <div className="absolute bottom-2 left-2 right-2 bg-white/80 backdrop-blur-md py-1.5 px-2 rounded-xl text-[10px] font-black text-p3 text-center">
            cute clip 🎀
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-md bg-amber-50 group min-h-[100px]">
          <ImageWithFallback
            src="660104089_17895009111434601_2008328626148869452_n.jpg"
            fallback={IMAGES.starry}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute bottom-2 left-2 right-2 bg-white/80 backdrop-blur-md py-1.5 px-2 rounded-xl text-[10px] font-black text-p3 text-center">
            favorite person 💕
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          triggerHearts(12);
          triggerConfetti(8);
          onNext();
        }}
        className="font-baloo font-bold text-white bg-gradient-to-r from-pink-400 to-p3 hover:from-pink-500 hover:to-p3 transition-all duration-300 py-3 px-8 rounded-2xl shadow-md active:scale-95 cursor-pointer max-w-[270px] mx-auto w-full text-center"
      >
        See the real moments 🎬
      </button>
    </div>
  );
}

/* ════════════════════════════════════════
   12. MEMORABLE MOMENTS CINEMATIC VIEWER
════════════════════════════════════════ */
export function MomentsView({ onNext, triggerHearts, triggerConfetti }: CommonProps) {
  const [mIdx, setMIdx] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoError, setVideoError] = useState(false);

  const currentMoment = MOMENTS[mIdx];

  // Reload media when index changes
  useEffect(() => {
    setVideoError(false);
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [mIdx]);

  const handleNextMoment = () => {
    triggerHearts(10);
    if (mIdx < MOMENTS.length - 1) {
      setMIdx(prev => prev + 1);
    } else {
      triggerConfetti(35);
      onNext();
    }
  };

  const progressFraction = ((mIdx + 1) / MOMENTS.length) * 100;

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-slate-950 text-white rounded-[32px] select-none">
      {/* Top thin progress bar */}
      <div className="h-1 bg-white/10 w-full z-20">
        <div 
          className="h-full bg-gradient-to-r from-pink-500 to-amber-300 transition-all duration-300"
          style={{ width: `${progressFraction}%` }}
        />
      </div>

      {/* Immersive cinematic player zone */}
      <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">
        {/* Ambient glow */}
        <div className="absolute inset-0 bg-radial-gradient(circle_at_50%_75%,rgba(233,68,147,0.18),transparent_60%) pointer-events-none" />

        {/* Index indicator */}
        <span className="absolute top-4 right-4 z-20 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-[10px] font-black tracking-wider">
          {mIdx + 1} / {MOMENTS.length}
        </span>

        {currentMoment.type === "video" && !videoError ? (
          <video
            ref={videoRef}
            src={currentMoment.src}
            muted
            loop
            autoPlay
            playsInline
            onError={() => setVideoError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <ImageWithFallback
            src={currentMoment.fallbackSrc}
            fallback={IMAGES.starry}
            alt="Moment"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Cinematic shade gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10 pointer-events-none" />
      </div>

      {/* Description block */}
      <div className="p-5 flex flex-col gap-3.5 z-20 bg-slate-950">
        <span className="text-[10px] font-black tracking-widest text-pink-400 uppercase">
          MOMENT {mIdx + 1} OF {MOMENTS.length}
        </span>
        <p 
          className="font-serif font-bold text-sm md:text-base leading-relaxed text-slate-100"
          dangerouslySetInnerHTML={{ __html: currentMoment.c }}
        />
        
        <div className="flex justify-end mt-1">
          <button
            onClick={handleNextMoment}
            className="font-baloo font-bold text-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 rounded-xl active:scale-95 transition-all duration-200 cursor-pointer"
          >
            {mIdx < MOMENTS.length - 1 ? "Next moment →" : "See the final 🎉"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   13. FINAL CELEBRATION VIEW
════════════════════════════════════════ */
export function FinalView({ onNext, triggerHearts, triggerConfetti, triggerToast }: CommonProps) {
  const [blessingBounced, setBlessingBounced] = useState(false);

  const handleHeartsShower = (e: React.MouseEvent<HTMLButtonElement>) => {
    setBlessingBounced(true);
    triggerHearts(40, e.clientX, e.clientY);
    triggerConfetti(20);
    triggerToast("Maryam is officially crowned! Maximum pink blessing unlocked! 👑");
    setTimeout(() => setBlessingBounced(false), 800);
  };

  return (
    <div className="flex flex-col gap-4 w-full h-full items-center justify-center text-center">
      <div className="relative flex-1 rounded-[28px] p-5 border border-glass-border shadow-xl bg-white/40 flex flex-col gap-4 items-center justify-center relative overflow-hidden w-full">
        {/* Soft radial glow gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,232,148,0.3),transparent_55%),radial-gradient(ellipse_at_20%_100%,rgba(218,193,255,0.25),transparent_50%)] pointer-events-none" />

        {/* Crown visual animation */}
        <div className="relative mb-2">
          <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-4xl animate-bounce select-none">👑</span>
          <div className="w-28 h-28 md:w-32 md:h-32 rounded-3xl overflow-hidden border-4 border-white shadow-[0_20px_50px_rgba(233,68,147,0.3)] bg-pink-100">
            <ImageWithFallback
              src="660104089_17895009111434601_2008328626148869452_n.jpg"
              fallback={IMAGES.roses}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <h2 className="font-serif font-black text-2xl md:text-3xl text-ink leading-none">
          She said <span className="text-p3">Yes.</span>
        </h2>
        
        <p className="text-ink2 font-black text-[11px] leading-relaxed max-w-[32ch]">
          Maryam wins the entire pink kingdom, Sumair's absolute devotion, and a proud Love Meter locked at 100%! 🌸
        </p>

        {/* Heart warming romantic dedication message */}
        <motion.div 
          animate={blessingBounced ? { scale: [1, 1.03, 1], rotate: [0, 1, -1, 0] } : {}}
          className="text-xs md:text-sm font-bold text-ink italic leading-relaxed bg-white/60 p-4 rounded-2xl border border-white/80 shadow-inner select-text max-h-[160px] overflow-y-auto"
        >
          <strong>Maryam,</strong> you are, without a doubt, the most genuine blessing in my life. Your smile alone makes the hardest days feel lighter. You bring warmth, color, and a kind of quiet magic I never knew I needed — until you were there. Every single moment with you feels like a gift I didn't deserve but am endlessly grateful for. Thank you for simply being you. My favorite person, always and forever. 💗
        </motion.div>

        {/* Double final action buttons */}
        <div className="grid grid-cols-2 gap-3 w-full mt-2">
          <button
            onClick={handleHeartsShower}
            className="py-3 px-4 rounded-xl bg-gradient-to-r from-pink-400 to-p3 text-white font-baloo font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 fill-white" />
            More Hearts 💖
          </button>
          
          <button
            onClick={() => {
              triggerHearts(10);
              onNext(); // resets back to cover
            }}
            className="py-3 px-4 rounded-xl bg-gradient-to-r from-amber-100 to-amber-200 border border-amber-300 text-amber-900 font-baloo font-bold text-xs hover:scale-105 active:scale-95 transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Replay 🔁
          </button>
        </div>
      </div>
    </div>
  );
}
