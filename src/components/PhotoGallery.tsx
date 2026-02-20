import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// ✏️ REPLACE THESE WITH YOUR OWN PHOTO URLs or import your photos
// You can upload photos in the chat and use them here!
const PLACEHOLDER_PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&q=80",
    caption: "Our first memory 🌸",
  },
  {
    src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&q=80",
    caption: "Just us ❤️",
  },
  {
    src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&q=80",
    caption: "Smiling together 😊",
  },
  {
    src: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=600&q=80",
    caption: "Golden hour magic ✨",
  },
  {
    src: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=600&q=80",
    caption: "Forever yours 💕",
  },
  {
    src: "https://images.unsplash.com/photo-1484186304000-84eb48e8b29a?w=600&q=80",
    caption: "My favourite person 🌷",
  },
];

export default function PhotoGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () =>
    setLightboxIndex((i) => (i !== null ? (i - 1 + PLACEHOLDER_PHOTOS.length) % PLACEHOLDER_PHOTOS.length : 0));
  const next = () =>
    setLightboxIndex((i) => (i !== null ? (i + 1) % PLACEHOLDER_PHOTOS.length : 0));

  return (
    <section id="gallery" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 gradient-soft opacity-60 pointer-events-none" />
      <div className="max-w-5xl mx-auto relative z-10">
        <h2 className="section-title">Our Memories 📸</h2>
        <p className="section-subtitle">Every picture holds a thousand feelings</p>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {PLACEHOLDER_PHOTOS.map((photo, index) => (
            <div
              key={index}
              className="break-inside-avoid group cursor-pointer relative rounded-2xl overflow-hidden shadow-soft transition-all duration-400 hover:scale-[1.03] hover:shadow-float"
              onClick={() => openLightbox(index)}
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(345_70%_30%/0.6)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="font-body text-white text-sm font-medium drop-shadow-md">
                  {photo.caption}
                </p>
              </div>
              {/* Glow border on hover */}
              <div className="absolute inset-0 rounded-2xl ring-2 ring-rose/0 group-hover:ring-rose/40 transition-all duration-300" />
            </div>
          ))}
        </div>
        <p className="text-center mt-6 text-sm font-body text-[hsl(var(--muted-foreground))] italic">
          ✏️ Replace the photos above with your own memories!
        </p>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[hsl(340_30%_10%/0.85)] backdrop-blur-md animate-fade-in-scale"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-3xl w-full mx-4 animate-fade-in-scale"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={PLACEHOLDER_PHOTOS[lightboxIndex].src}
              alt={PLACEHOLDER_PHOTOS[lightboxIndex].caption}
              className="w-full max-h-[80vh] object-contain rounded-2xl shadow-float"
            />
            <p className="text-center mt-3 font-script text-2xl text-white drop-shadow-md">
              {PLACEHOLDER_PHOTOS[lightboxIndex].caption}
            </p>

            {/* Controls */}
            <button
              onClick={closeLightbox}
              className="absolute -top-4 -right-4 w-10 h-10 rounded-full gradient-rose text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
            >
              <X size={18} />
            </button>
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur text-white flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur text-white flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
