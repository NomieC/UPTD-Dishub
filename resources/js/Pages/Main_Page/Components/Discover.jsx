import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/motion";

const Discover = () => {
    return (
        <div className="p-6 bg-gray-100 h-full pb-24">
            <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
                {/* Header */}
                <motion.div
                    variants={fadeIn("up", "tween", 0.2, 0.75)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex justify-between items-center mb-4"
                >
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <span className="text-yellow-500">&#9632;</span> News
                    </h2>
                    <a href="#" className="text-sm text-yellow-500">
                        VIEW MORE NEWS &rarr;
                    </a>
                </motion.div>

                {/* Main News */}
                <motion.div
                    variants={fadeIn("up", "tween", 0.2, 0.75)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 relative bg-blue-900 text-yellow-500 rounded-lg overflow-hidden h-[400px] shadow-lg"
                >
                    {/* Text Section */}
                    <div className="p-8 flex flex-col justify-start relative z-10 w-full md:w-1/2">
                        <h3 className="text-lg font-bold">
                            Perangkat Daerah Kota Tangerang Selatan Tangsel
                        </h3>
                        <p className="text-sm mt-2 text-white">
                            aokwakwakwakwakwakwakwaokwak
                            oawkoawkowakokwakoawkawkowk...
                        </p>
                        <button className="mt-4 bg-white text-black py-2 px-4 rounded-full flex items-center gap-2">
                            Selengkapnya &rarr;
                        </button>
                    </div>
                    {/* Image Section with Stronger Smoke Effect */}
                    <div className="absolute top-0 right-0 w-1/2 h-full">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-transparent opacity-100"></div>
                        <img
                            src="/images/gambar1.jpg" // Pastikan gambar ada di folder public
                            alt="News"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </motion.div>

                {/* Sub News */}
                <motion.div
                    variants={fadeIn("up", "tween", 0.2, 0.75)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6"
                >
                    {[1, 2].map((item) => (
                        <div
                            key={item}
                            className="relative bg-blue-900 text-yellow-400 rounded-lg overflow-hidden h-[250px] flex shadow-lg"
                        >
                            {/* Text Section - Position Adjusted */}
                            <div className="p-6 flex flex-col justify-start relative z-10 w-1/2">
                                <h4 className="text-md font-bold">
                                    Pengenalan Dishub Tangerang Selatan
                                </h4>
                                <a
                                    href="#"
                                    className="text-sm text-yellow-400 mt-2 block"
                                >
                                    See More &rarr;
                                </a>
                            </div>
                            {/* Image Section with Stronger Smoke Effect */}
                            <div className="absolute top-0 right-0 w-1/2 h-full">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-transparent opacity-100"></div>
                                <img
                                    src="/images/gambar1.jpg" // Pastikan gambar ada di folder public
                                    alt="News"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Discover;
