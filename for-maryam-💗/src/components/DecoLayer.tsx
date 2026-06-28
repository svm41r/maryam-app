import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

interface DecoElement {
  id: number;
  type: "star" | "heart" | "moon" | "flower" | "butterfly";
  left: number;
  size: number;
  delay: number;
  duration: number;
}

export default function DecoLayer() {
  const [elements, setElements] = useState<DecoElement[]>([]);

  useEffect(() => {
    const types: Array<DecoElement["type"]> = ["star", "heart", "moon", "flower", "butterfly"];
    const items: DecoElement[] = [];
    
    // Create 20 random ambient floating elements
    for (let i = 0; i < 20; i++) {
      items.push({
        id: i,
        type: types[i % types.length],
        left: Math.random() * 100, // percentage
        size: 14 + Math.random() * 16, // px
        delay: Math.random() * -20, // negative delay so they are pre-distributed
        duration: 15 + Math.random() * 15, // seconds
      });
    }
    setElements(items);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft drifting clouds */}
      <div className="absolute top-[8%] left-[-5%] w-44 h-14 bg-white/70 blur-[1px] rounded-full opacity-30 animate-pulse duration-5000" />
      <div className="absolute top-[55%] right-[-5%] w-36 h-12 bg-pink-100/70 blur-[1px] rounded-full opacity-40 animate-pulse duration-7000" />
      <div className="absolute bottom-[10%] left-[15%] w-28 h-10 bg-amber-50/60 blur-[1px] rounded-full opacity-30 animate-pulse duration-9000" />

      {elements.map((el) => {
        const style: React.CSSProperties = {
          left: `${el.left}%`,
          width: `${el.size}px`,
          height: `${el.size}px`,
        };

        // Render pure CSS vectors for floating ornaments
        return (
          <motion.div
            key={el.id}
            className="absolute opacity-15"
            style={style}
            initial={{ y: "110vh", rotate: 0 }}
            animate={{
              y: "-10vh",
              rotate: 360,
              x: [0, (el.id % 2 === 0 ? 15 : -15), 0],
            }}
            transition={{
              duration: el.duration,
              delay: el.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {el.type === "star" && (
              <div 
                className="w-full h-full bg-amber-300"
                style={{
                  clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                }}
              />
            )}
            {el.type === "heart" && (
              <div className="relative w-full h-full bg-pink-400 rotate-45 rounded-sm before:content-[''] before:absolute before:w-full before:h-full before:bg-pink-400 before:rounded-full before:left-[-50%] before:top-0 after:content-[''] after:absolute after:w-full after:h-full after:bg-pink-400 after:rounded-full after:left-0 after:top-[-50%]" />
            )}
            {el.type === "moon" && (
              <div className="w-full h-full rounded-full bg-amber-200 shadow-[-4px_-2px_0_0_#ffeb99]" />
            )}
            {el.type === "flower" && (
              <div className="relative w-[70%] h-[70%] bg-pink-400 rounded-full mx-auto my-auto shadow-[-5px_0_0_-2px_#ff79b4,5px_0_0_-2px_#ff79b4,0_-5px_0_-2px_#ff79b4,0_5px_0_-2px_#ff79b4] after:content-[''] after:absolute after:w-[40%] after:h-[40%] after:bg-amber-200 after:rounded-full after:top-[30%] after:left-[30%]" />
            )}
            {el.type === "butterfly" && (
              <div className="relative w-full h-full flex justify-between">
                <div className="w-[45%] h-full bg-indigo-300 rounded-full origin-right animate-wingFlap" style={{ animation: "wingFlap 0.4s ease-in-out infinite alternate" }} />
                <div className="w-[45%] h-full bg-indigo-300 rounded-full origin-left animate-wingFlap" style={{ animation: "wingFlap 0.4s ease-in-out infinite alternate-reverse" }} />
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
