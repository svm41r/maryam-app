import { FactCard, GameRound, MomentItem, PromiseCategory } from "./types";

// Import our beautiful custom generated image assets
import bunnyImg from "./assets/images/maryam_bunny_1782621471115.jpg";
import starryImg from "./assets/images/maryam_starry_sky_1782621486724.jpg";
import rosesImg from "./assets/images/maryam_roses_1782621501065.jpg";

export const IMAGES = {
  bunny: bunnyImg,
  starry: starryImg,
  roses: rosesImg,
};

export const FACT_CARDS: FactCard[] = [
  {
    emoji: "🔬",
    title: "Scientists have officially confirmed Maryam is the main character of the universe.",
    sub: "They are currently studying the supporting cast, but results are pending indefinitely.",
  },
  {
    emoji: "📊",
    title: "100% of people who have ever met Maryam think she is absolutely amazing.",
    sub: "The other 0% simply haven't had the immense privilege of meeting her yet.",
  },
  {
    emoji: "⚠️",
    title: "Warning: extended exposure to Maryam causes involuntary smiling.",
    sub: "Side effects include sudden rushes of happiness and an overwhelming urge to text her good morning.",
  },
  {
    emoji: "📖",
    title: "The word 'favourite' was originally invented just to describe her.",
    sub: "Historians and linguists are in complete agreement. This is an undisputed historical fact.",
  },
  {
    emoji: "🌙",
    title: "She possesses the superpower to turn bad days into amazing ones just by existing.",
    sub: "No credentials or training required. She just smiles, and the room completely lights up.",
  }
];

export const GAME_ROUNDS: GameRound[] = [
  {
    q: "Do you love Sumair? 💖",
    note: "A classic question. The game is pretending to be neutral, but we know the truth.",
    yes: "Yes, deeply! 💗",
    no: "No",
    toast: "The No button has filed a protest. It looks extremely nervous.",
  },
  {
    q: "Are you sure you don't want to press yes? 🌸",
    note: "The official Love Committee recommends yes with 100% confidence.",
    yes: "Okay, yes 💕",
    no: "Still no",
    toast: "That No button just tripped over its own confidence. Nice try!",
  },
  {
    q: "What if yes comes with unlimited sweet compliments? 🍬",
    note: "Sumair is adorable, thoughtful, and impossible to beat in caring.",
    yes: "I accept! 🥰",
    no: "Hmm no",
    toast: "The No button is running out of options. It's hiding behind your memories.",
  },
  {
    q: "Pick the answer that makes the sweetness meter sparkle. ✨",
    note: "Scientific data confirms: pressing yes produces maximum sparkle levels.",
    yes: "Sparkly yes! 🌟",
    no: "Plain no",
    toast: "No is far too plain for a wonderful person like Maryam.",
  },
  {
    q: "Would you rather be right, or be extra cute AND right? 🎀",
    note: "This is not a trick question. Just a tiny, ribbon-wrapped love trap.",
    yes: "Cute & right! 👑",
    no: "Just right",
    toast: "The system upgraded your answer to 'Cute and right' anyway. You're welcome!",
  },
  {
    q: "This is the last chance for the No button to behave... 🛑",
    note: "It promised to behave itself this time. It lied.",
    yes: "Yes, obviously! 💝",
    no: "No?",
    toast: "The No button has officially retired and joined the Yes fan club.",
  },
  {
    q: "Final boss question: Do you love Sumair with all your heart? 💘",
    note: "Only one button is brave enough to handle this beautiful ending.",
    yes: "Yes, forever! 💞",
    no: "Yes but shy",
    toast: "Even the alternative says yes. Absolute character growth. Perfect!",
  }
];

export const MOMENTS: MomentItem[] = [
  {
    type: "video",
    src: "1b8736841a73484480120a540d86f01c.MOV",
    fallbackSrc: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop", // Fallback romance image
    c: "Every time I see this, I smile. <em>Every. Single. Time.</em>",
  },
  {
    type: "video",
    src: "8e6169f36e8c4a39b7cacf3fe5d10c3d.MOV",
    fallbackSrc: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800&auto=format&fit=crop",
    c: "You have absolutely no idea how much I love this clip. <em>None.</em>",
  },
  {
    type: "video",
    src: "09daf1a0ae2e4485affacc3bc6cfe6bb.MOV",
    fallbackSrc: "https://images.unsplash.com/photo-1494972308805-463bc619b34e?q=80&w=800&auto=format&fit=crop",
    c: "I saved this the second I got it. I'd save it <em>a thousand times more.</em>",
  },
  {
    type: "video",
    src: "360c42a278454876acce341d0b28507a.MOV",
    fallbackSrc: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    c: "The way you exist is genuinely unfair. <em>Unfair to everyone else.</em>",
  },
  {
    type: "image",
    src: "A99E1CD2-04B7-4281-912B-A861D5AAC681.JPEG",
    fallbackSrc: rosesImg,
    c: "This picture stops me mid-scroll <em>every single time.</em> You are genuinely unreal.",
  },
  {
    type: "video",
    src: "bd84a023c9a8461ca3d0e6b83c17ea8b.MOV",
    fallbackSrc: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop",
    c: "This little moment lives <em>rent-free</em> in my head. A permanent, very welcome tenant.",
  },
  {
    type: "video",
    src: "0b2c88a35a364e2fa9a17ebe722243df.MOV",
    fallbackSrc: starryImg,
    c: "One day I'll tell you how many times I have rewatched this. <em>Today is not that day.</em>",
  }
];

export const PROMISE_CATEGORIES: PromiseCategory[] = [
  {
    id: "tired",
    label: "When you're tired",
    emoji: "🛌",
    subtitle: "For when you've had an exhausting day",
  },
  {
    id: "sad",
    label: "When you feel sad",
    emoji: "🧸",
    subtitle: "For when the world gets overwhelming",
  },
  {
    id: "future",
    label: "Vows for our future",
    emoji: "💒",
    subtitle: "Promises for the beautiful life ahead",
  },
  {
    id: "because",
    label: "Just because",
    emoji: "💌",
    subtitle: "Sweet reminders of my devotion",
  }
];

export const LOVE_LETTER_LINES: string[] = [
  "Hey you.",
  "Yeah, you. The one reading this with those beautiful eyes.",
  "Sumair made this whole website just for you,",
  "which either makes him the most romantic boyfriend ever,",
  "or completely unhinged. (Probably both, let's be real).",
  "",
  "But here's the absolute truth —",
  "you matter. A lot.",
  "More than Sumair usually manages to say out loud.",
  "",
  "You make completely ordinary days feel like a movie.",
  "You make laughing feel like the easiest thing in the world.",
  "You make everything in life just... so much better.",
  "",
  "So here it is, wrapped in your favorite soft pink,",
  "filled with cute hearts, memories, and a slightly rigged game:",
  "",
  "I'm really, truly glad you exist, Maryam. You're my favorite. 🌸"
];
