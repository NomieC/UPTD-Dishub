import React from "react";
import { motion } from "framer-motion";

export default function FeatureA({ content }) {
    if (!content || !Array.isArray(content) || content.length === 0) return null;

    const { heading, subheading, description, features = [] } = content[0];

    return (
        <section className="py-24 overflow-hidden bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    {subheading && (
                        <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-3">
                            {subheading}
                        </h2>
                    )}
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                        {heading}
                    </h1>
                    {description && (
                        <p className="text-xl text-gray-500">
                            {description}
                        </p>
                    )}
                </div>

                <div className="space-y-24">
                    {features.map((feature, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <div key={index} className={`flex flex-col lg:flex-row items-center gap-12 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                                <motion.div 
                                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.7, ease: "easeOut" }}
                                    className="w-full lg:w-1/2"
                                >
                                    <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] group">
                                        <div className="absolute inset-0 bg-indigo-600/10 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                                        <img 
                                            src={`/storage/${feature.image}`} 
                                            alt={feature.title} 
                                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                            onError={(e) => { e.target.src = 'https://placehold.co/800x600/e2e8f0/475569?text=Image+Not+Found' }}
                                        />
                                    </div>
                                </motion.div>

                                <motion.div 
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                                    className="w-full lg:w-1/2"
                                >
                                    <div className="inline-flex items-center justify-center p-3 bg-indigo-50 rounded-xl mb-6 text-indigo-600 shadow-sm border border-indigo-100">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                    </div>
                                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                                    <p className="text-lg text-gray-600 leading-relaxed mb-8">
                                        {feature.description}
                                    </p>
                                    
                                    {feature.buttonUrl && feature.buttonText && (
                                        <a href={feature.buttonUrl} className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-500 group">
                                            {feature.buttonText}
                                            <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                        </a>
                                    )}
                                </motion.div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
