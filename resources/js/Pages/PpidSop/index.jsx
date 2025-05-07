import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/Components/Navbar/Navbar";
import Footer from "@/Components/Footer/CallFooter";
import SopPage from "./Components/SopPage";

export default function Index() {
    return (
      <div className="bg-gray-100 min-h-screen z-[-1] overflow-hidden">
            <div className="relative  isolate px-6 lg:px-8">
                {/* Background Atas */}
                <motion.div
                    initial={{ opacity: 0.6 }}
                    animate={{
                        x: [0, 100, -100, 0],
                        y: [0, -80, 80, 0],
                        opacity: 0.6,
                    }}
                    transition={{
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 20,
                        ease: "easeInOut",
                    }}
                    className="absolute inset-x-0 -top-80 h-[500px] sm:h-[800px] -z-10 overflow-hidden blur-3xl"
                >
                    <div
                        className="relative left-1/2 w-[72rem] -translate-x-1/2 bg-gradient-to-tr from-purple-400 to-indigo-400 opacity-30"
                        style={{
                            clipPath:
                                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                        }}
                    />
                </motion.div>

                {/* Main Content */}
                <div className="relative z-10 flex flex-col min-h-screen">
                    <Navbar />
                    <main className="flex-grow">
                        <SopPage />
                    </main>
                    <Footer />
                </div>

                {/* Background Bawah */}
                <motion.div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 -z-10 transform-gpu overflow-hidden blur-2xl"
                    animate={{ x: [0, -80, 80, 0], y: [0, 60, -60, 0] }}
                    transition={{
                        repeat: Infinity,
                        duration: 14,
                        ease: "easeInOut",
                    }}
                >
                    <div
                        className="relative left-1/2 aspect-[1155/678] w-[36rem] -translate-x-1/2 bg-gradient-to-tr from-purple-400 to-indigo-400 opacity-40 sm:w-[72rem]"
                        style={{
                            clipPath:
                                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                        }}
                    />
                </motion.div>
            </div>
        </div>
    );
}
