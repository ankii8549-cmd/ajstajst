import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";

// ✏️ REPLACE WITH YOUR OWN MUSIC URL (mp3 link)
// You can upload music to a public URL or use a free romantic track.
// Example: A beautiful piano piece from a CDN
const MUSIC_URL =
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <>
      <audio ref={audioRef} src={MUSIC_URL} loop preload="none" />

      {/* Floating music button */}
      <div
        className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3"
        style={{ filter: "drop-shadow(0 4px 16px hsl(345 70% 65% / 0.4))" }}
      >
        {/* Volume mute toggle (shows when playing) */}
        {isPlaying && (
          <button
            onClick={toggleMute}
            className="w-10 h-10 rounded-full glass-card border border-rose/30 flex items-center justify-center text-rose hover:scale-110 transition-transform animate-fade-in-scale"
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        )}

        {/* Main play/pause button */}
        <button
          onClick={togglePlay}
          className="w-14 h-14 rounded-full gradient-rose flex items-center justify-center text-white shadow-lg glow-rose hover:scale-110 transition-all duration-300 relative"
        >
          {isPlaying ? (
            <Pause size={22} />
          ) : (
            <Play size={22} className="ml-0.5" />
          )}
          {/* Ripple ring when playing */}
          {isPlaying && (
            <span className="absolute inset-0 rounded-full animate-ping border-2 border-rose/40" />
          )}
        </button>

        {/* Label */}
        <div className="glass-card px-3 py-1 rounded-full text-xs font-body text-[hsl(var(--muted-foreground))] flex items-center gap-1.5 border border-rose/20">
          <Music size={11} className="text-rose" />
          {isPlaying ? "♪ Playing" : "Music"}
        </div>
      </div>
    </>
  );
}
