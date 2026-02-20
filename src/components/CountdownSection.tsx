import { useEffect, useState } from "react";

// ✏️ SET YOUR GIRLFRIEND'S BIRTHDAY HERE (format: YYYY-MM-DD)
const BIRTHDAY_DATE = "2025-12-25";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const now = new Date();
  const target = new Date(BIRTHDAY_DATE);

  // If birthday has passed this year, target next year
  if (target < now) {
    target.setFullYear(target.getFullYear() + 1);
  }

  const diff = target.getTime() - now.getTime();

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Digit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-20 h-20 md:w-28 md:h-28 rounded-2xl flex items-center justify-center glass-card animate-glow-pulse"
        style={{ boxShadow: "var(--glow-rose)" }}
      >
        <span className="font-script text-4xl md:text-5xl text-deep-rose font-bold">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="font-body text-xs tracking-widest uppercase text-[hsl(var(--muted-foreground))]">
        {label}
      </span>
    </div>
  );
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const isBirthday =
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0;

  return (
    <section id="countdown" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-rose/10 blur-3xl" />
      </div>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <h2 className="section-title">Counting Down ⏳</h2>
        <p className="section-subtitle">Until your special day</p>

        {isBirthday ? (
          <div className="animate-fade-in-scale">
            <p className="font-great-vibes text-6xl text-deep-rose animate-heartbeat">
              🎂 Happy Birthday! 🎂
            </p>
            <p className="font-body text-[hsl(var(--muted-foreground))] mt-4 italic">
              Today is your magical day, my love!
            </p>
          </div>
        ) : (
          <div className="flex justify-center gap-4 md:gap-8 flex-wrap">
            <Digit value={timeLeft.days} label="Days" />
            <Digit value={timeLeft.hours} label="Hours" />
            <Digit value={timeLeft.minutes} label="Minutes" />
            <Digit value={timeLeft.seconds} label="Seconds" />
          </div>
        )}

        <p className="mt-8 font-body text-sm text-[hsl(var(--muted-foreground))] italic">
          ✏️ Edit the birthday date in CountdownSection.tsx
        </p>
      </div>
    </section>
  );
}
