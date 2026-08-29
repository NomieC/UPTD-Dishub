import React from "react";
import { motion } from "framer-motion";

export default function ContentC({ content }) {
    if (!content || !Array.isArray(content) || content.length === 0) return null;

    const { heading, subheading, description, image, buttonUrl, buttonText } = content[0];

    return (
        <section className="relative w-full h-[80vh] min-h-[600px] flex items-end justify-center overflow-hidden">
            {/* Background Image */}
            <motion.div 
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${image ? `/storage/${image}` : 'https://placehold.co/1920x1080/e2e8f0/475569?text=Image+Not+Found'})` }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
            </motion.div>

            {/* Content Box */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-3xl bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 sm:p-12 shadow-2xl"
                >
                    {subheading && (
                        <p className="text-indigo-300 font-semibold tracking-wide uppercase text-sm mb-4">
                            {subheading}
                        </p>
                    )}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight drop-shadow-md">
                        {heading}
                    </h1>
                    {description && (
                        <p className="text-lg text-gray-200 mb-8 leading-relaxed max-w-2xl">
                            {description}
                        </p>
                    )}
                    
                    {buttonUrl && buttonText && (
                        <a 
                            href={buttonUrl} 
                            className="inline-flex items-center justify-center px-8 py-4 font-semibold text-gray-900 bg-white rounded-full hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-lg"
                        >
                            {buttonText}
                        </a>
                    )}
                </motion.div>
            </div>
        </section>
    );
}