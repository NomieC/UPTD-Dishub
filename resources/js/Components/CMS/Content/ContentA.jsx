import React from "react";
import { motion } from "framer-motion";

export default function ContentA({ content }) {
    if (!content) return null;
    const data = Array.isArray(content) ? content[0] : content;
    const { heading, subheading, features = [] } = data;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } }
    };

    return (
        <div className="bg-white py-24 sm:py-32 overflow-hidden">
            <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    {subheading && (
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-sm font-bold tracking-widest text-indigo-600 uppercase mb-3"
                        >
                            {subheading}
                        </motion.h2>
                    )}
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mx-auto max-w-lg text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl"
                    >
                        {heading}
                    </motion.p>
                </div>

                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="mt-10 grid gap-6 sm:mt-16 lg:grid-cols-3 auto-rows-[300px]"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className={`relative overflow-hidden group shadow-lg rounded-3xl ${
                                index === 0 ? "lg:col-span-2 lg:row-span-2" : ""
                            }`}
                        >
                            <div className="absolute inset-0 bg-gray-900">
                                <img
                                    src={`/storage/${feature.image}`}
                                    alt={feature.title}
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                    onError={(e) => { e.target.src = 'https://placehold.co/800x600/e2e8f0/475569?text=Image+Not+Found' }}
                                />
                            </div>
                            
                            {/* Modern Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-900/40 to-transparent p-8 flex flex-col justify-end">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-white text-2xl font-bold mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-3">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
