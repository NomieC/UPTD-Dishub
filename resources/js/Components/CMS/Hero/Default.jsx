import React from "react";
import { motion } from "framer-motion";

export default function HeroDefault({ content }) {
    if (!content || !Array.isArray(content) || content.length === 0)
        return null;
    const array = content[0];

    const fadeIn = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    return (
        <div className="bg-gray-50 h-screen z-[-1] overflow-hidden relative">
            <div className="relative h-full isolate px-6 pt-14 lg:px-8">
                {/* Gradient background atas (Animasi berputar lambat) */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 150, ease: "linear" }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 origin-center"
                >
                    <div
                        style={{
                            clipPath:
                                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                        }}
                        className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-50 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
                    />
                </motion.div>

                {/* Konten utama */}
                <div className="relative lg:h-full w-full mx-auto max-w-4xl py-72 lg:py-56 flex flex-row items-center justify-center text-center">
                    {/* Text */}
                    <motion.div 
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
                        }}
                        className="z-10 absolute text-center w-full px-4"
                    >
                        <motion.h1 variants={fadeIn} className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-7xl drop-shadow-sm">
                            {array.title}
                        </motion.h1>
                        <motion.p variants={fadeIn} className="mt-6 text-lg font-medium text-gray-600 sm:text-2xl max-w-2xl mx-auto drop-shadow-sm">
                            {array.subtitle}
                        </motion.p>
                        <motion.div variants={fadeIn} className="mt-10 flex items-center justify-center gap-x-6">
                            <a
                                href={array.buttonUrl}
                                className="relative inline-flex items-center justify-center rounded-full bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl hover:bg-indigo-500 hover:scale-105 hover:shadow-indigo-500/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
                            >
                                {array.buttonText}
                                <span className="absolute inset-0 rounded-full bg-white opacity-0 hover:opacity-10 transition-opacity"></span>
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Gambar hardcoded */}
                    <motion.img
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                        src="/images/walid.png"
                        alt="Walikota"
                        className="absolute lg:bottom-0 bottom-[-40%] md:bottom-[-70%] right-[50%] md:right-[55%] lg:right-[85%] w-[245px] md:w-[400px] lg:w-[450px] drop-shadow-2xl z-[5]"
                    />
                    <motion.img
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
                        src="/images/wakilwalid.png"
                        alt="Wakil Walikota"
                        className="absolute lg:bottom-0 bottom-[-40%] md:bottom-[-70%] left-[50%] md:left-[50%] lg:left-[80%] w-[275px] md:w-[450px] lg:w-[500px] drop-shadow-2xl z-[5]"
                    />
                </div>

                {/* Gradient bawah */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[calc(100%-20rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-36rem)] pointer-events-none"
                >
                    <div
                        style={{
                            clipPath:
                                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                        }}
                        className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-40 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
                    />
                </div>
            </div>
        </div>
    );
}
