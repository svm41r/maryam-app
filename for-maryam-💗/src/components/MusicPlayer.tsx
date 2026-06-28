import { useEffect, useRef, useState } from "react";
import { Music, Music4, Volume2, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  playTrigger: boolean;
}

export default function MusicPlayer({ playTrigger }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.2); // Default to 20% volume as requested

  useEffect(() => {
    // Setup audio element
    const audio = new Audio("https://assets.codepen.io/4358584/Anitek_-_01_-_Kisses.mp3");
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Trigger play on user interaction from parent
  useEffect(() => {
    if (playTrigger && audioRef.current && !isPlaying) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.log("Autoplay blocked or audio interrupted:", err);
        });
    }
  }, [playTrigger]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log(err));
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="flex items-center gap-2 bg-white/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-glass-border shadow-sm text-ink z-50">
      <button
        onClick={togglePlay}
        className="p-1.5 rounded-full hover:bg-pink-100 transition-colors flex items-center justify-center"
        title={isPlaying ? "Pause music" : "Play music"}
        id="btn_play_music"
      >
        {isPlaying ? (
          <Music4 className="w-4 h-4 text-p3 animate-bounce" />
        ) : (
          <Music className="w-4 h-4 text-ink2" />
        )}
      </button>

      <div className="flex items-center gap-1">
        <button
          onClick={toggleMute}
          className="p-1 rounded-full hover:bg-pink-100 transition-colors"
          title={isMuted ? "Unmute" : "Mute"}
          id="btn_mute_music"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="w-3.5 h-3.5 text-ink2" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-p3" />
          )}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            const v = parseFloat(e.target.value);
            setVolume(v);
            if (isMuted && v > 0) setIsMuted(false);
          }}
          className="w-12 h-1 accent-p3 cursor-pointer bg-pink-100 rounded-lg appearance-none"
          title="Music Volume"
          id="music_volume_slider"
        />
        <span className="text-[10px] font-mono font-bold text-ink2 min-w-[20px] text-right">
          {isMuted ? "0" : Math.round(volume * 100)}%
        </span>
      </div>
    </div>
  );
}
