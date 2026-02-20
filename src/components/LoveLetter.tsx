import { useState } from "react";

// ✏️ EDIT YOUR LOVE LETTER HERE
const LETTER_CONTENT = `My Dearest Love,

Babyyy Sabse Pehle to bhot Bada wala Thankyou Mere life me aane ke liye. apko idea v nahi hai aap kitne important ho mere liye ab to main aapke bina apni life imagine v nahi kar sakta, 

i know main bhot padeshan karta hu apko bhot ladta hu aapse but is sabse jyada pyaar karta hu betuuuuuuu

bas kuch saal ki or baat h hai fir to apko roz hi jhelna padega mujhe wo v in person waise ab tk to aadat ho jaani chaiye thi aapko meri bakchodiyon ki jo v main karta hu but koi nhi itne jldi to picha nhi chootega mere se jhelna to pdega you don't have any option babyyyyyyyyyy. 

On your birthday, I want you to know that every single day with you is a celebration. 

I love you more than words could ever hold but I will spend every day of my life trying to show you.

With every heartbeat,
Yours forever 💕`;

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="love-letter" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-16 w-64 h-64 rounded-full bg-rose/10 blur-3xl" />
        <div className="absolute bottom-10 left-16 w-72 h-72 rounded-full bg-lavender/10 blur-3xl" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        <h2 className="section-title">A Letter For You 💌</h2>
        <p className="section-subtitle">Open with love</p>

        {/* Envelope wrapper */}
        <div className="flex flex-col items-center gap-8">
          {!isOpen ? (
            /* Closed envelope */
            <div
              className="cursor-pointer group w-72 h-52 md:w-96 md:h-64 relative select-none"
              onClick={() => setIsOpen(true)}
            >
              {/* Envelope body */}
              <div
                className="w-full h-full rounded-2xl relative overflow-hidden transition-all duration-300 group-hover:scale-105"
                style={{
                  background: "linear-gradient(145deg, hsl(350 80% 95%), hsl(270 50% 92%))",
                  boxShadow: "var(--shadow-float)",
                  border: "2px solid hsl(340 60% 85%)",
                }}
              >
                {/* Envelope flap bottom triangle */}
                <div
                  className="absolute bottom-0 left-0 right-0"
                  style={{
                    height: "55%",
                    background: "linear-gradient(180deg, hsl(350 75% 92%), hsl(320 60% 88%))",
                    clipPath: "polygon(0 100%, 50% 0%, 100% 100%)",
                  }}
                />
                {/* Left fold */}
                <div
                  className="absolute top-0 left-0 bottom-0 w-1/2"
                  style={{
                    background: "linear-gradient(135deg, hsl(350 70% 90%), transparent)",
                    clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                    opacity: 0.8,
                  }}
                />
                {/* Right fold */}
                <div
                  className="absolute top-0 right-0 bottom-0 w-1/2"
                  style={{
                    background: "linear-gradient(225deg, hsl(270 50% 88%), transparent)",
                    clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
                    opacity: 0.8,
                  }}
                />
                {/* Top flap */}
                <div
                  className="absolute top-0 left-0 right-0"
                  style={{
                    height: "50%",
                    background: "linear-gradient(180deg, hsl(345 70% 88%), hsl(350 75% 92%))",
                    clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                    transformOrigin: "top center",
                    transition: "transform 0.3s ease",
                    transform: "rotateX(0deg)",
                  }}
                />

                {/* Heart seal */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div
                    className="w-12 h-12 rounded-full gradient-rose flex items-center justify-center text-2xl animate-heartbeat glow-rose"
                    style={{ boxShadow: "var(--glow-rose)" }}
                  >
                    ❤️
                  </div>
                </div>
              </div>

              {/* Click hint */}
              <p className="text-center mt-4 font-body text-sm text-[hsl(var(--muted-foreground))] italic group-hover:text-rose transition-colors">
                Tap to open your letter 💌
              </p>
            </div>
          ) : (
            /* Open letter */
            <div className="w-full animate-fade-up">
              {/* Open envelope bottom */}
              <div
                className="mx-auto w-72 h-12 md:w-96 rounded-b-2xl mb-0"
                style={{
                  background: "linear-gradient(145deg, hsl(350 80% 93%), hsl(270 50% 90%))",
                  border: "2px solid hsl(340 60% 85%)",
                  borderTop: "none",
                }}
              />

              {/* Letter paper */}
              <div
                className="glass-card p-8 md:p-12 mx-auto w-full relative"
                style={{
                  background: "linear-gradient(160deg, hsl(30 80% 99%), hsl(350 60% 98%), hsl(270 40% 98%))",
                  boxShadow: "var(--shadow-float)",
                  borderTop: "none",
                  borderRadius: "0 0 1.5rem 1.5rem",
                }}
              >
                {/* Decorative lines */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute left-12 right-12 h-px bg-rose/10"
                    style={{ top: `${4.5 + i * 2.8}rem` }}
                  />
                ))}

                <div className="relative z-10">
                  <p className="font-great-vibes text-deep-rose text-4xl text-center mb-6">
                    To My Love 💕
                  </p>
                  <div className="font-body text-[hsl(var(--foreground))] leading-8 whitespace-pre-line text-[0.95rem] md:text-base">
                    {LETTER_CONTENT}
                  </div>
                </div>

                {/* Decorative heart corners */}
                <span className="absolute top-4 right-4 text-rose/30 text-3xl">🌸</span>
                <span className="absolute bottom-4 left-4 text-lavender/40 text-3xl">💜</span>
              </div>

              <button
                className="mt-4 mx-auto block font-body text-sm text-[hsl(var(--muted-foreground))] underline hover:text-rose transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Close the letter
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
