import heroBg from "@/assets/hero-bg.jpg";

interface HeroSectionProps {
  onScrollDown: () => void;
}

export default function HeroSection({ onScrollDown }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Soft overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(350_80%_95%/0.35)] via-[hsl(270_50%_90%/0.45)] to-[hsl(340_60%_90%/0.6)]" />

      {/* Decorative circles */}
      <div className="absolute top-16 left-10 w-48 h-48 rounded-full bg-blush/30 blur-3xl animate-shimmer-pulse" />
      <div className="absolute bottom-24 right-10 w-64 h-64 rounded-full bg-lavender/30 blur-3xl animate-shimmer-pulse" style={{ animationDelay: "1.2s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-petal/20 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 gap-6">
        {/* Top sparkle */}
        <div className="flex gap-3 text-2xl animate-fade-up" style={{ animationDelay: "0.1s", opacity: 0 }}>
          <span className="animate-twinkle" style={{ animationDelay: "0s" }}>✨</span>
          <span className="animate-twinkle" style={{ animationDelay: "0.4s" }}>🌸</span>
          <span className="animate-twinkle" style={{ animationDelay: "0.8s" }}>✨</span>
        </div>

        <h1
          className="font-great-vibes text-deep-rose animate-fade-up"
          style={{
            fontSize: "clamp(2.8rem, 9vw, 6rem)",
            textShadow: "0 2px 20px hsl(345 70% 65% / 0.35), 0 0 40px hsl(270 50% 75% / 0.2)",
            animationDelay: "0.3s",
            opacity: 0,
          }}
        >
          Happy Birthday My Love ❤️
        </h1>

        <p
          className="font-body text-[hsl(340_30%_35%)] font-light italic animate-fade-up max-w-lg leading-relaxed"
          style={{ fontSize: "clamp(1rem, 3vw, 1.3rem)", animationDelay: "0.6s", opacity: 0 }}
        >
          A small surprise made with all my heart
        </p>

        <div className="animate-fade-up" style={{ animationDelay: "0.9s", opacity: 0 }}>
          <button className="btn-romantic mt-4 text-lg" onClick={onScrollDown}>
            Click for Your Surprise 💌
          </button>
        </div>

        {/* Scroll cue */}
        <div className="animate-fade-up mt-8" style={{ animationDelay: "1.3s", opacity: 0 }}>
          <div className="flex flex-col items-center gap-1 text-[hsl(340_40%_55%)] text-sm">
            <span className="font-body">scroll down</span>
            <div className="w-0.5 h-8 bg-gradient-to-b from-[hsl(345_70%_65%)] to-transparent rounded-full animate-shimmer-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
