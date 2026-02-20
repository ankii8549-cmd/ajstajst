import { useRef } from "react";
import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import OurStory from "@/components/OurStory";
import PhotoGallery from "@/components/PhotoGallery";
import LoveLetter from "@/components/LoveLetter";
import ReasonsSection from "@/components/ReasonsSection";
import CountdownSection from "@/components/CountdownSection";
import MusicPlayer from "@/components/MusicPlayer";
import FinalSurprise from "@/components/FinalSurprise";

export default function Index() {
  const storyRef = useRef<HTMLDivElement>(null);

  const scrollToStory = () => {
    storyRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Ambient floating hearts — always visible */}
      <FloatingHearts />

      {/* Floating music player */}
      <MusicPlayer />

      {/* ── Hero ─────────────────────────────────── */}
      <HeroSection onScrollDown={scrollToStory} />

      {/* ── All romantic sections ────────────────── */}
      <div ref={storyRef}>
        <OurStory />
      </div>

      {/* Soft divider */}
      <Divider />

      <PhotoGallery />

      <Divider />

      <LoveLetter />

      <Divider />

      <ReasonsSection />

      <Divider />

      <CountdownSection />

      <Divider />

      <FinalSurprise />

      {/* Footer */}
      <footer className="py-8 text-center relative z-10">
        <p className="font-great-vibes text-2xl text-deep-rose animate-shimmer-pulse">
          Made with ❤️ for you
        </p>
        <p className="font-body text-xs text-[hsl(var(--muted-foreground))] mt-1 italic">
          Happy Birthday, my love 🌸
        </p>
      </footer>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center justify-center py-2 px-8">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose/30 to-transparent" />
      <span className="mx-4 text-lg text-rose/50">🌸</span>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-rose/30 to-transparent" />
    </div>
  );
}
