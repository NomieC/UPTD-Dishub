import React from "react";
import { motion } from "framer-motion";

// Helper animation variant
const fadeIn = (direction = "up", type = "tween", delay = 0, duration = 1) => {
    return {
        hidden: {
            y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
            x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
            opacity: 0,
        },
        show: {
            y: 0,
            x: 0,
            opacity: 1,
            transition: { type, delay, duration, ease: "easeOut" },
        },
    };
};

// Internal Modern Card Component
const FeatureCard = ({ title, content, index }) => (
    <motion.div
        whileHover={{ y: -5, transition: { duration: 0.2 } }}
        className="group relative bg-white/50 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300"
    >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6 font-bold text-lg shadow-inner">
                {index + 1}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                {title}
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
                {content}
            </p>
        </div>
    </motion.div>
);

export default function FeatureDefault({ content }) {
    if (!content || !Array.isArray(content) || content.length === 0)
        return null;

    const {
        heading,
        subheading,
        features = [],
        buttonText,
        buttonUrl,
    } = content[0];

    return (
        <div className="bg-gray-50 py-24 relative overflow-hidden">
            <div className="relative isolate mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Subheading */}
                <motion.h2
                    variants={fadeIn("up", "tween", 0.1, 0.8)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="text-center text-sm sm:text-base font-bold tracking-widest uppercase text-indigo-600"
                >
                    {subheading}
                </motion.h2>

                {/* Heading */}
                <motion.p
                    variants={fadeIn("up", "tween", 0.2, 0.8)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="mx-auto mt-4 max-w-3xl text-center text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900"
                >
                    {heading}
                </motion.p>

                {/* macOS Style Window Container */}
                <motion.div
                    variants={fadeIn("up", "tween", 0.3, 0.8)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="w-full mt-16 bg-white/70 backdrop-blur-xl border border-white/80 rounded-2xl shadow-2xl relative z-[1] overflow-hidden ring-1 ring-black/5"
                >
                    <div className="flex items-center p-4 bg-gray-100/50 border-b border-gray-200/50">
                        {["#ff605c", "#ffbd44", "#00ca4e"].map((color, i) => (
                            <div key={i} className="px-1.5">
                                <span
                                    className="inline-block w-3.5 h-3.5 rounded-full shadow-sm"
                                    style={{ backgroundColor: color }}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="p-8 sm:p-12">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {features.map((item, idx) => (
                                <FeatureCard
                                    key={idx}
                                    index={idx}
                                    title={item.title}
                                    content={item.description}
                                />
                            ))}
                        </div>

                        {/* CTA Button */}
                        {buttonText && buttonUrl && (
                            <div className="mt-12 text-center">
                                <a
                                    href={buttonUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block relative px-8 py-4 font-semibold text-white rounded-full bg-indigo-600 shadow-xl shadow-indigo-200 hover:bg-indigo-500 hover:-translate-y-1 hover:shadow-indigo-300 transition-all duration-300"
                                >
                                    {buttonText}
                                </a>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Background Decoration */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[calc(100%-20rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-40rem)] pointer-events-none"
                >
                    <div
                        style={{
                            clipPath:
                                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                        }}
                        className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#9089fc] to-[#ff80b5] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
                    />
                </div>
            </div>
        </div>
    );
}
