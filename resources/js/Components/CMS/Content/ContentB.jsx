import React from "react";
import { motion } from "framer-motion";

export default function ContentB({ content }) {
    if (!content || !Array.isArray(content) || content.length === 0) return null;

    const { heading, subheading, bodyText, image, sidebarTitle, sidebarItems = [] } = content[0];

    return (
        <section className="bg-gray-50 py-24 sm:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
                    
                    {/* Main Content Area */}
                    <div className="w-full lg:w-2/3">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-10"
                        >
                            {subheading && (
                                <p className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-3">
                                    {subheading}
                                </p>
                            )}
                            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                                {heading}
                            </h1>
                        </motion.div>

                        {image && (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.98 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="mb-10 rounded-2xl overflow-hidden shadow-lg aspect-video"
                            >
                                <img 
                                    src={`/storage/${image}`} 
                                    alt={heading} 
                                    className="w-full h-full object-cover"
                                    onError={(e) => { e.target.src = 'https://placehold.co/800x450/e2e8f0/475569?text=Image+Not+Found' }}
                                />
                            </motion.div>
                        )}

                        <motion.div 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="prose prose-lg prose-indigo text-gray-600 max-w-none"
                        >
                            {bodyText ? (
                                <div dangerouslySetInnerHTML={{ __html: bodyText }} />
                            ) : (
                                <p>Detail konten akan muncul di sini.</p>
                            )}
                        </motion.div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="w-full lg:w-1/3">
                        <motion.div 
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="sticky top-24 bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100"
                        >
                            <h3 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">
                                {sidebarTitle || "Informasi Tambahan"}
                            </h3>
                            
                            <ul className="space-y-6">
                                {sidebarItems && sidebarItems.length > 0 ? (
                                    sidebarItems.map((item, index) => (
                                        <li key={index} className="flex items-start">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 mr-4">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-semibold text-gray-900">{item.title}</h4>
                                                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                                            </div>
                                        </li>
                                    ))
                                ) : (
                                    // Placeholder sidebar items
                                    [1, 2, 3].map((_, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mr-4">
                                                <span className="text-xs">{idx + 1}</span>
                                            </div>
                                            <div>
                                                <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
                                                <div className="h-3 w-32 bg-gray-100 rounded"></div>
                                            </div>
                                        </li>
                                    ))
                                )}
                            </ul>
                            
                            <div className="mt-8 pt-6 border-t border-gray-100">
                                <a href="#" className="flex items-center justify-center w-full px-4 py-3 border border-transparent text-sm font-medium rounded-xl text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors">
                                    Lihat Selengkapnya
                                </a>
                            </div>
                        </motion.div>
                    </div>
                    
                </div>
            </div>
        </section>
    );
}