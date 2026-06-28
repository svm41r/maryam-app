export type ScreenType =
  | "cover"
  | "news"
  | "facts"
  | "letter"
  | "slider"
  | "confession"
  | "compliments" // Added: dynamic Gemini compliment creator
  | "promises"    // Added: dynamic Gemini promise generator
  | "warn"
  | "game"
  | "gallery"
  | "moments"
  | "final";

export interface FactCard {
  emoji: string;
  title: string;
  sub: string;
}

export interface GameRound {
  q: string;
  note: string;
  yes: string;
  no: string;
  toast: string;
}

export interface MomentItem {
  type: "video" | "image";
  src: string;
  fallbackSrc: string; // fallback in case the local media file isn't uploaded
  c: string;
}

export interface PromiseCategory {
  id: "tired" | "sad" | "future" | "because";
  label: string;
  emoji: string;
  subtitle: string;
}
