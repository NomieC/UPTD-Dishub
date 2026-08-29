import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeaderB({ content }) {
  const [current, setCurrent] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const total = content?.length || 0;

  const preloadImages = () => {
    if (!content) return;
    let loaded = 0;
    content.forEach((slide) => {
      const img = new Image();
      img.src = `/storage/${slide.image}`;
      img.onload = () => {
        loaded++;
        if (loaded === content.length) setImagesLoaded(true);
      };
      img.onerror = () => {
        // Fallback if image fails to load
        loaded++;
        if (loaded === content.length) setImagesLoaded(true);
      }
    });
  };

  const nextSlide = () => setCurrent((prev) => (prev + 1) % total);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    preloadImages();
  }, [content]);

  useEffect(() => {
    if (!imagesLoaded || total === 0) return;
    const interval = setInterval(nextSlide, 8000); // 8 seconds per slide
    return () => clearInterval(interval);
  }, [imagesLoaded, total]);

  if (!content || total === 0) return null;
  // If images are loading, we can show a placeholder or just the first slide without images
  // For now, let's render it anyway and images will pop in

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gray-900 group">
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(/storage/${content[current].image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/50" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full items-center justify-center text-white text-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="max-w-3xl bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-3xl shadow-2xl"
          >
            {content[current].subtitle && (
              <p className="text-sm md:text-base font-semibold tracking-widest text-indigo-300 uppercase mb-4">
                {content[current].subtitle}
              </p>
            )}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight drop-shadow-md">
              {content[current].title}
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              {content[current].description}
            </p>
            {content[current].buttonText && (
              <a
                href={content[current].buttonUrl}
                className="inline-block bg-white text-gray-900 font-bold px-8 py-3.5 rounded-full hover:bg-indigo-50 hover:text-indigo-700 hover:scale-105 transition-all duration-300 shadow-lg"
              >
                {content[current].buttonText}
              </a>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows (visible on hover) */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-6 transform -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/50 z-20"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-6 transform -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/50 z-20"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {content.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              current === index ? "bg-white w-8" : "bg-white/40 hover:bg-white/70"
            }`}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}