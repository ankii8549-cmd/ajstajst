import { useState } from "react";

// ✏️ EDIT YOUR FINAL MESSAGE HERE
const FINAL_MESSAGE = "Will you always be mine? 💍";
const FINAL_SUBTEXT =
  "Every day I fall in love with you all over again. You are my greatest adventure, my safest place, and my most beautiful reason to smile. I love you yesterday, today, forever. Happy Birthday, my love.once again Happy birthdayy betuuu I love you babe 🌸";

interface Confetti {
  id: number;
  x: number;
  color: string;
  duration: number;
  delay: number;
  size: number;
  emoji: string;
}

const CONFETTI_EMOJIS = ["❤️", "🌸", "💕", "✨", "🌷", "💖", "🎉", "💫"];
const CONFETTI_COLORS = [
  "hsl(345 70% 65%)",
  "hsl(270 50% 75%)",
  "hsl(350 80% 85%)",
  "hsl(42 80% 65%)",
  "hsl(320 60% 75%)",
];

export default function FinalSurprise() {
  const [revealed, setRevealed] = useState(false);
  const [confetti, setConfetti] = useState<Confetti[]>([]);

  const handleReveal = () => {
    setRevealed(true);
    const newConfetti: Confetti[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      duration: 3 + Math.random() * 3,
      delay: Math.random() * 2,
      size: 14 + Math.random() * 14,
      emoji: CONFETTI_EMOJIS[Math.floor(Math.random() * CONFETTI_EMOJIS.length)],
    }));
    setConfetti(newConfetti);
  };

  return (
    <section
      id="final-surprise"
      className="py-20 px-6 relative overflow-hidden min-h-[60vh] flex items-center"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, hsl(345 70% 92%), hsl(270 55% 88%), hsl(350 80% 94%))",
        }}
      />

      {/* Confetti burst */}
      {confetti.map((c) => (
        <span
          key={c.id}
          className="absolute pointer-events-none select-none"
          style={{
            left: `${c.x}%`,
            top: "-20px",
            fontSize: `${c.size}px`,
            animation: `confetti-fall ${c.duration}s ${c.delay}s ease-in forwards`,
          }}
        >
          {c.emoji}
        </span>
      ))}

      <div className="max-w-2xl mx-auto relative z-10 text-center w-full">
        <h2 className="section-title mb-2">One More Thing... 💖</h2>
        <p className="section-subtitle">The most important thing of all</p>

        {!revealed ? (
          <div className="flex flex-col items-center gap-6 animate-float-gentle">
            {/* Pulsing heart */}
            <div className="text-7xl animate-heartbeat">💌</div>
            <p className="font-body text-[hsl(var(--muted-foreground))] italic text-lg">
              Are you ready?
            </p>
            <button className="btn-romantic text-xl px-10 py-5" onClick={handleReveal}>
              One Last Thing 💖
            </button>
          </div>
        ) : (
          <div className="animate-fade-in-scale flex flex-col items-center gap-8">
            {/* Big heart */}
            <div
              className="text-8xl md:text-9xl animate-heartbeat"
              style={{ filter: "drop-shadow(0 0 30px hsl(345 70% 65% / 0.6))" }}
            >
              ❤️
            </div>

            {/* Main message */}
            <h3
              className="font-great-vibes text-deep-rose"
              style={{
                fontSize: "clamp(2rem, 7vw, 4.5rem)",
                textShadow: "0 2px 20px hsl(345 70% 65% / 0.4)",
                lineHeight: 1.2,
              }}
            >
              {FINAL_MESSAGE}
            </h3>

            {/* Sub message */}
            <div
              className="glass-card p-8 max-w-xl mx-auto"
              style={{ boxShadow: "var(--shadow-float)" }}
            >
              <p className="font-body text-[hsl(var(--foreground))] leading-8 text-base md:text-lg italic">
                {FINAL_SUBTEXT}
              </p>
            </div>

            {/* Floating hearts row */}
            <div className="flex gap-4 text-4xl mt-4">
              {["❤️", "💕", "🌸", "💖", "✨"].map((e, i) => (
                <span
                  key={i}
                  className="animate-float-gentle"
                  style={{ animationDelay: `${i * 0.3}s` }}
                >
                  {e}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
