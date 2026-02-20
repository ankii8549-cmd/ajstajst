import { useEffect, useState } from "react";

interface Heart {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  emoji: string;
}

const EMOJIS = ["❤️", "🌸", "💕", "💖", "🌷", "💝", "✨", "🫶"];

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const generated: Heart[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: 14 + Math.random() * 20,
      duration: 8 + Math.random() * 10,
      delay: Math.random() * 12,
      opacity: 0.3 + Math.random() * 0.5,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    }));
    setHearts(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute animate-float-heart select-none"
          style={{
            left: `${heart.x}%`,
            bottom: "-60px",
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
            "--duration": `${heart.duration}s`,
            "--delay": `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          } as React.CSSProperties}
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  );
}
