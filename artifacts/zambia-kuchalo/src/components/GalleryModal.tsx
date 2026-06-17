import { useState, useEffect, useRef } from "react";
import { X, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Place {
  id: string;
  name: string;
  tagline: string;
  img: string;
}

interface GalleryModalProps {
  place: Place | null;
  onClose: () => void;
}

const GALLERY_IMAGES = [
  "?auto=format&fit=crop&w=800&q=80",
  "?auto=format&fit=crop&w=800&q=80&sat=-30",
  "?auto=format&fit=crop&w=800&q=80&bri=10",
  "?auto=format&fit=crop&w=800&q=80&con=10",
  "?auto=format&fit=crop&w=800&q=80&sharp=10",
];

function buildGallery(baseImg: string): string[] {
  const base = baseImg.split("?")[0];
  return [
    base + "?w=800&q=80",
    base + "?w=800&q=80&grayscale",
    base + "?w=800&q=80",
    base + "?w=800&q=80",
    base + "?w=800&q=80",
  ];
}

const EXTRA_IMGS: Record<string, string[]> = {};

export default function GalleryModal({ place, onClose }: GalleryModalProps) {
  const [imgIndex, setImgIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const images = place ? [
    place.img.split("?")[0] + "?w=800&q=80",
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80",
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
  ] : [];

  useEffect(() => {
    setImgIndex(0);
    setPaused(false);
  }, [place]);

  useEffect(() => {
    if (!place || paused) return;
    timerRef.current = setInterval(() => {
      setImgIndex(prev => (prev + 1) % images.length);
    }, 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [place, paused, images.length]);

  const handleInteraction = () => {
    setPaused(true);
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeout(() => setPaused(false), 8000);
  };

  const prev = () => {
    handleInteraction();
    setImgIndex(i => (i - 1 + images.length) % images.length);
  };

  const next = () => {
    handleInteraction();
    setImgIndex(i => (i + 1) % images.length);
  };

  return (
    <AnimatePresence>
      {place && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ maxWidth: "430px", margin: "0 auto" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 300 }}
            className="relative w-full h-full flex flex-col"
            style={{ background: "#000" }}
            onClick={e => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              data-testid="button-gallery-close"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 glass-card flex items-center justify-center"
              style={{ width: "36px", height: "36px", borderRadius: "50%" }}
            >
              <X size={18} className="text-white" />
            </button>

            {/* Image slider */}
            <div className="flex-1 relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={imgIndex}
                  src={images[imgIndex]}
                  alt={place.name}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover"
                  style={{ position: "absolute", inset: 0 }}
                />
              </AnimatePresence>

              {/* Overlay gradient */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)",
                }}
              />

              {/* Navigation arrows */}
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 glass-card flex items-center justify-center"
                style={{ width: "36px", height: "36px", borderRadius: "50%" }}
              >
                <ChevronLeft size={18} className="text-white" />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 glass-card flex items-center justify-center"
                style={{ width: "36px", height: "36px", borderRadius: "50%" }}
              >
                <ChevronRight size={18} className="text-white" />
              </button>

              {/* Place name */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h2 className="text-white font-bold text-xl">{place.name}</h2>
                <p className="text-white/70 text-sm mt-1">{place.tagline}</p>
              </div>
            </div>

            {/* Dots indicator */}
            <div className="flex items-center justify-center gap-1.5 py-3" style={{ background: "#0a0a0a" }}>
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setImgIndex(i); handleInteraction(); }}
                  style={{
                    width: i === imgIndex ? "20px" : "6px",
                    height: "6px",
                    borderRadius: "3px",
                    background: i === imgIndex ? "#3a7d44" : "rgba(255,255,255,0.3)",
                    transition: "all 0.3s ease",
                    border: "none",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>

            {/* Video placeholder */}
            <div
              className="glass-card mx-3 mb-3 flex items-center gap-3 cursor-pointer"
              style={{ padding: "12px 16px" }}
              onClick={handleInteraction}
            >
              <div
                className="flex items-center justify-center flex-shrink-0"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  background: "rgba(58,125,68,0.2)",
                  border: "1.5px solid rgba(58,125,68,0.6)",
                }}
              >
                <Play size={18} style={{ color: "#3a7d44", marginLeft: "2px" }} />
              </div>
              <div>
                <p className="text-white text-sm font-medium">{place.name} — Experience Video</p>
                <p className="text-white/50 text-xs mt-0.5">Video coming soon</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
