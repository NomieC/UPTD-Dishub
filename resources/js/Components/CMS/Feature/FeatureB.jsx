import React from "react";
import { motion } from "framer-motion";

export default function FeatureB({ content }) {
    if (!content || !Array.isArray(content) || content.length === 0) return null;

    const { heading, subheading, description, features = [] } = content[0];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.95, y: 20 },
        visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
    };

    return (
        <section className="py-24 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    {subheading && (
                        <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-3">
                            {subheading}
                        </h2>
                    )}
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                        {heading}
                    </h1>
                    {description && (
                        <p className="text-xl text-gray-500">
                            {description}
                        </p>
                    )}
                </div>

                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]"
                >
                    {features.map((feature, index) => {
                        // Pola Bento Grid: index 0 (besar), index 1 & 2 (kecil), index 3 (besar memanjang), dll
                        let colSpan = "col-span-1";
                        let rowSpan = "row-span-1";

                        if (index === 0) {
                            colSpan = "md:col-span-2";
                            rowSpan = "md:row-span-2";
                        } else if (index === 3) {
                            colSpan = "md:col-span-3";
                            rowSpan = "md:row-span-1";
                        } else if (index === 4) {
                            colSpan = "md:col-span-1";
                            rowSpan = "md:row-span-2";
                        } else if (index === 5) {
                            colSpan = "md:col-span-2";
                            rowSpan = "md:row-span-1";
                        }

                        return (
                            <motion.div 
                                key={index} 
                                variants={itemVariants}
                                className={`relative rounded-3xl overflow-hidden group shadow-lg ring-1 ring-gray-900/5 ${colSpan} ${rowSpan}`}
                            >
                                {/* Background Image */}
                                {feature.image ? (
                                    <>
                                        <img 
                                            src={`/storage/${feature.image}`} 
                                            alt={feature.title} 
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            onError={(e) => { e.target.src = 'https://placehold.co/800x600/e2e8f0/475569?text=Image+Not+Found' }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent"></div>
                                    </>
                                ) : (
                                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600"></div>
                                )}

                                {/* Content Overlay */}
                                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-200 transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className={`text-gray-200 line-clamp-2 ${rowSpan === "md:row-span-2" ? 'md:line-clamp-4' : ''}`}>
                                        {feature.description}
                                    </p>
                                    {feature.buttonUrl && (
                                        <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">
                                            <a href={feature.buttonUrl} className="inline-flex items-center text-white font-semibold text-sm bg-white/20 hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-full">
                                                {feature.buttonText || "Learn More"}
                                                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}