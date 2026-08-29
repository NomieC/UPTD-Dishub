import React from "react";
import { motion } from "framer-motion";

export default function ContentDefault({ content }) {
    if (!content || !Array.isArray(content) || content.length === 0) return null;

    const { heading, subheading, description, bodyText, image, date, author } = content[0];

    return (
        <section className="bg-white py-24 sm:py-32 overflow-hidden">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 text-center"
                >
                    {subheading && (
                        <span className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-4 inline-block">
                            {subheading}
                        </span>
                    )}
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                        {heading}
                    </h1>
                    {description && (
                        <p className="text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
                            {description}
                        </p>
                    )}
                    
                    {(date || author) && (
                        <div className="mt-8 flex items-center justify-center gap-4 text-sm text-gray-500">
                            {author && <span className="font-medium text-gray-900">{author}</span>}
                            {author && date && <span className="w-1 h-1 rounded-full bg-gray-300"></span>}
                            {date && <span>{date}</span>}
                        </div>
                    )}
                </motion.div>

                {image && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mb-16 relative rounded-3xl overflow-hidden shadow-2xl aspect-[16/9]"
                    >
                        <img 
                            src={`/storage/${image}`} 
                            alt={heading} 
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = 'https://placehold.co/1200x675/e2e8f0/475569?text=Image+Not+Found' }}
                        />
                    </motion.div>
                )}

                {/* Simulated Prose for rich text */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="prose prose-lg prose-indigo mx-auto text-gray-600"
                >
                    {/* Render actual HTML content safely if from CMS, else fallback to text */}
                    {bodyText ? (
                        <div dangerouslySetInnerHTML={{ __html: bodyText }} />
                    ) : (
                        <p className="lead">
                            Konten belum tersedia. Silakan lengkapi isi artikel di CMS.
                        </p>
                    )}
                </motion.div>
            </div>
        </section>
    );
}