import { useState } from "react";

// ✏️ EDIT YOUR REASONS HERE — add or remove as many as you like!
const REASONS = [
  { front: "01", back: "Tere se pyaar karne ke liye laakho reasons kam padenge" },
  { front: "02", back: "Tu itni care krti h, mere har problem me saath rehti hai mere" },
  { front: "03", back: "Mere itne chutiyape ke baad v mera saath nhi chora kabhi" },
  { front: "04", back: "Itna pdeshan karne ke baad bhi jhel rhi hai mujhe✨" },
  { front: "05", back: "Or apke sundarta ke to kehne hi kya👀" },
  { front: "06", back: "Haan thode daant thede h but lipsss ummmmmm 😊" },
  { front: "07", back: "Aaap mere life ke best gift ho isse better ldki bhagwan de hi nahi sakte the mujhe💪" },
  { front: "08", back: "Or return gift to doge hi aap mujhe ifykyk.....picssss🍀" },
];

export default function ReasonsSection() {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <section id="reasons" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-blush/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-lavender/20 blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="section-title">Why I Love You 💖</h2>
        <p className="section-subtitle">Tap each card to reveal a reason</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {REASONS.map((reason, i) => {
            const isFlipped = flipped.has(i);
            return (
              <div
                key={i}
                className="cursor-pointer h-40 md:h-48"
                style={{ perspective: "1000px" }}
                onClick={() => toggle(i)}
              >
                <div
                  className="relative w-full h-full transition-all duration-700"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front */}
                  <div
                    className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center gap-2 select-none"
                    style={{
                      backfaceVisibility: "hidden",
                      background: "linear-gradient(135deg, hsl(350 80% 93%), hsl(270 50% 90%))",
                      border: "2px solid hsl(340 60% 88%)",
                      boxShadow: "var(--shadow-card)",
                    }}
                  >
                    <span className="font-great-vibes text-4xl text-deep-rose">{reason.front}</span>
                    <span className="font-body text-xs text-[hsl(var(--muted-foreground))] italic">tap to reveal</span>
                    <span className="text-xl">❤️</span>
                  </div>

                  {/* Back */}
                  <div
                    className="absolute inset-0 rounded-2xl flex items-center justify-center p-4 select-none"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      background: "var(--gradient-rose)",
                      boxShadow: "var(--glow-rose)",
                    }}
                  >
                    <p className="font-body text-white text-center text-sm leading-relaxed font-medium">
                      {reason.back}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
