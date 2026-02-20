import { useEffect, useRef, useState } from "react";

interface Milestone {
  date: string;
  title: string;
  description: string;
  emoji: string;
}

// ✏️ EDIT YOUR STORY MILESTONES HERE
const MILESTONES: Milestone[] = [
  {
    date: "The Beginning",
    title: "How We Met",
    description: "It was one of those ordinary days that somehow turned into the most extraordinary moment of my life. I saw you and everything changed.",
    emoji: "🌟",
  },
  {
    date: "Our First Talk",
    title: "Hello, Beautiful",
    description: "I remember being nervous, heart racing, hands trembling a little. But you smiled and suddenly everything felt right in the world.",
    emoji: "💬",
  },
  {
    date: "First Date",
    title: "The Day That Changed Everything",
    description: "We laughed, we talked for hours without noticing the time passing. I knew that evening that you were someone truly special.",
    emoji: "🌹",
  },
  {
    date: "A Special Moment",
    title: "When I Knew",
    description: "There was this one quiet moment — just us — when I realized I never wanted to imagine a life without you in it.",
    emoji: "💫",
  },
  {
    date: "Today & Always",
    title: "Our Beautiful Journey",
    description: "Every day with you is a gift. Every smile, every hug, every little memory — they're all treasures I hold close to my heart.",
    emoji: "❤️",
  },
];

export default function OurStory() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = itemRefs.current.map((ref, index) => {
      if (!ref) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, index]));
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(ref);
      return observer;
    });

    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  return (
    <section id="our-story" className="py-20 px-6 relative overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-lavender/20 blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto">
        <h2 className="section-title">Our Story 🌸</h2>
        <p className="section-subtitle">Every love story is beautiful, but ours is my favourite</p>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-rose via-lavender to-petal rounded-full hidden md:block" />

          <div className="flex flex-col gap-12">
            {MILESTONES.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              const isVisible = visibleItems.has(index);

              return (
                <div
                  key={index}
                  ref={(el) => { itemRefs.current[index] = el; }}
                  className={`relative flex flex-col md:flex-row items-center gap-6 transition-all duration-700 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  } ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Card */}
                  <div className={`glass-card p-6 flex-1 ${isLeft ? "md:text-right" : "md:text-left"}`}>
                    <span className="text-xs font-body font-semibold tracking-widest uppercase text-[hsl(var(--rose))] opacity-70">
                      {milestone.date}
                    </span>
                    <h3 className="font-script text-2xl text-deep-rose mt-1 mb-2">
                      {milestone.title}
                    </h3>
                    <p className="font-body text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>

                  {/* Center emoji bubble */}
                  <div className="flex-shrink-0 w-14 h-14 rounded-full gradient-rose flex items-center justify-center text-2xl glow-rose animate-float-gentle z-10 shadow-lg">
                    {milestone.emoji}
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
