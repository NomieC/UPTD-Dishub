import React from "react";
import { motion } from "framer-motion";

export default function HeaderA({ content }) {
  if (!content || !Array.isArray(content) || content.length === 0) return null;

  const slide = content[0]; // Ambil hanya satu slide (seperti hero statis)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative bg-gray-900 h-screen overflow-hidden">
      {/* Background Image with Zoom Effect */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(/storage/${slide.image})` }}
      >
        {/* Rich Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/60 to-gray-900/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/30 to-purple-900/30 mix-blend-multiply" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center text-white sm:px-12">
        <motion.div 
          className="max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Small Top Text */}
          {slide.topText && (
            <motion.p variants={itemVariants} className="mb-6 text-sm font-semibold tracking-widest uppercase text-indigo-300">
              {slide.topText}{" "}
              {slide.topLink && (
                <a href={slide.topLink} className="ml-2 text-white hover:text-indigo-400 transition-colors relative group">
                  Read more
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-400 transition-all group-hover:w-full"></span>
                </a>
              )}
            </motion.p>
          )}

          {/* Heading */}
          <motion.h1 variants={itemVariants} className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl drop-shadow-lg">
            {slide.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={itemVariants} className="mt-6 text-xl text-gray-300 max-w-2xl mx-auto drop-shadow-md leading-relaxed">
            {slide.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="mt-10 flex justify-center gap-x-6 items-center">
            <a
              href={slide.buttonUrl}
              className="relative rounded-full bg-indigo-500 px-8 py-3.5 text-sm font-bold text-white shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:bg-indigo-400 hover:shadow-[0_0_30px_rgba(99,102,241,0.7)] hover:-translate-y-1 transition-all duration-300"
            >
              {slide.buttonText}
            </a>
            {slide.secondaryButtonText && (
              <a
                href={slide.secondaryButtonUrl}
                className="text-sm font-semibold leading-6 text-gray-100 hover:text-white group flex items-center gap-2"
              >
                {slide.secondaryButtonText} 
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </a>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}