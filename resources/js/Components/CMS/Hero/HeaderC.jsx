import React from "react";
import { motion } from "framer-motion";

export default function HeaderC({ content }) {
  if (!content) return null;
  
  // Handle array or object content safely
  const data = Array.isArray(content) ? content[0] : content;
  if (!data) return null;

  // Asumsi properti data bisa bervariasi
  const bgImage = data.backgroundImage || data.image;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <section className="relative bg-gray-900 min-h-screen flex items-center overflow-hidden">
      {/* Background Image - Split style or full with heavy blur on one side */}
      <div className="absolute inset-0 flex">
        <div className="w-full lg:w-2/3 h-full bg-gray-900 relative z-10">
          {/* Subtle gradient on the dark side */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-950 opacity-90" />
        </div>
        <div className="hidden lg:block w-1/3 h-full relative">
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${bgImage?.startsWith('http') ? bgImage : '/storage/' + bgImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent" />
        </div>
      </div>
      
      {/* Mobile background (fallback) */}
      <div 
        className="lg:hidden absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${bgImage?.startsWith('http') ? bgImage : '/storage/' + bgImage})` }}
      />

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-6 py-32 sm:px-12 lg:px-16 w-full">
        <motion.div 
          className="max-w-2xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Small Top Text */}
          {data.topText && (
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-indigo-500"></span>
              <p className="text-sm font-bold tracking-widest uppercase text-indigo-400">
                {data.topText}
              </p>
            </motion.div>
          )}
  
          {/* Heading */}
          <motion.h1 variants={itemVariants} className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-7xl leading-tight">
            {data.title}
          </motion.h1>
  
          {/* Subtitle */}
          <motion.p variants={itemVariants} className="mt-8 text-lg text-gray-300 max-w-xl leading-relaxed">
            {data.subtitle || data.description}
          </motion.p>
  
          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="mt-12 flex flex-wrap gap-4">
            {data.primaryButtonUrl && (
              <a
                href={data.primaryButtonUrl}
                className="rounded-lg bg-indigo-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-500 hover:shadow-indigo-500/50 hover:-translate-y-1 transition-all duration-300"
              >
                {data.primaryButtonText || "Get Started"}
              </a>
            )}
            {data.secondaryButtonUrl && (
              <a
                href={data.secondaryButtonUrl}
                className="rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 px-8 py-4 text-sm font-semibold text-white hover:bg-white/20 hover:-translate-y-1 transition-all duration-300"
              >
                {data.secondaryButtonText || "Learn More"}
              </a>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}