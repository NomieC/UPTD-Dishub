import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Variants untuk transisi slide
const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    position: "absolute",
  }),
  center: {
    x: 0,
    opacity: 1,
    position: "relative",
  },
  exit: (direction) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    position: "absolute",
  }),
};

const CarouselBerita = ({ items }) => {
  const [[currentIndex, direction], setIndex] = useState([0, 0]);

  // Auto slide setiap 5 detik
  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1);
    }, 8000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const paginate = (newDirection) => {
    setIndex([
      (currentIndex + newDirection + items.length) % items.length,
      newDirection,
    ]);
  };

  const truncateText = (text, maxWords) => {
    const words = text.split(" ");
    return words.length > maxWords
      ? words.slice(0, maxWords).join(" ") + "..."
      : text;
  };

  return (
    <div className="relative h-[250px] md:h-[350px] lg:h-[450px] overflow-hidden mb-16 rounded-2xl shadow-lg">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={items[currentIndex].id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.3 },
          }}
          className="w-full h-full"
        >
          <img
            src={items[currentIndex].image}
            alt={items[currentIndex].title}
            className="w-full h-full object-cover rounded-2xl"
          />
          <div className="absolute inset-0 bg-black/50 flex items-center p-4 sm:p-8 rounded-2xl">
          <div className="max-w-xl text-white px-4 md:px-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                {items[currentIndex].title}
              </h2>
              <p className="text-sm sm:text-base md:text-lg line-clamp-4 mb-6">
                {truncateText(items[currentIndex].excerpt, 10)}
              </p>
              <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition">
                Selengkapnya
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Kontrol kiri */}
      <button
        onClick={() => paginate(-1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full z-20"
        aria-label="Sebelumnya"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Kontrol kanan */}
      <button
        onClick={() => paginate(1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full z-20"
        aria-label="Berikutnya"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Indikator titik */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() =>
              setIndex([index, index > currentIndex ? 1 : -1])
            }
            className={`w-3 h-3 rounded-full transition ${
              index === currentIndex ? "bg-white" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default CarouselBerita;