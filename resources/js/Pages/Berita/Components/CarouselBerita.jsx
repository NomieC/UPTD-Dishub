import React, { useEffect, useState } from "react";
import { slideIn, fadeIn, textVariant } from "@/motion";
import { motion } from "framer-motion";

const CarouselBerita = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Ganti slide setiap 5 detik
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === items.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [items.length]);

  const truncateText = (text, maxWords) => {
    const words = text.split(" ");
    return words.length > maxWords
      ? words.slice(0, maxWords).join(" ") + "..."
      : text;
  };

  return (
    <motion.div 
    variants={textVariant(0.2)}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.2 }}
    className="relative  px-32 mx-auto h-[250px] md:h-[350px] lg:h-[450px] overflow-hidden mb-16 rounded-2xl shadow-lg">
      {items.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image */}
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />

          {/* Overlay Content */}
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-start p-8">
            <div className="max-w-xl text-white">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                {item.title}
              </h2>
              <p className="text-sm sm:text-base md:text-lg line-clamp-4 mb-6">
              {truncateText(item.excerpt, 10)}
              </p>
              <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition">
                Selengkapnya
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Dot Indicators */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex gap-2">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? "bg-white" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default CarouselBerita;