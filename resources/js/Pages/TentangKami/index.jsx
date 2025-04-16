import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Navbar from "@/Components/Navbar/Navbar";

const baganSegedeGedeAnjing1 = "/images/bagan-segede-gede-anjing-1.png";
const tentangKamiImage = "/images/gambar1.jpg";

const milestoneImages = [
    {
        text: "Meningkatkan Kualitas Infrastruktur Transportasi: Mengembangkan dan memelihara infrastruktur transportasi darat, laut, dan udara yang memadai untuk menunjang mobilitas masyarakat dan pertumbuhan ekonomi.",
    },
    {
        text: "Menyediakan Layanan Transportasi yang Aman dan Nyaman: Menerapkan standar keselamatan dan kenyamanan dalam seluruh moda transportasi untuk menciptakan pengalaman perjalanan yang positif bagi masyarakat.",
    },
    {
        text: "Mengoptimalkan Penggunaan Teknologi dalam Transportasi: Mendorong inovasi teknologi dalam pengelolaan transportasi untuk meningkatkan efisiensi dan aksesibilitas layanan.",
    },
    {
        text: "Meningkatkan Kesadaran Keselamatan Berlalu Lintas: Melaksanakan program edukasi dan kampanye keselamatan transportasi untuk mengurangi kecelakaan dan meningkatkan kepatuhan terhadap peraturan lalu lintas.",
    },
    {
        text: "Mengembangkan Kerja Sama dengan Stakeholder: Menjalin kemitraan strategis dengan instansi pemerintah, swasta, dan masyarakat dalam rangka memperkuat sistem transportasi yang terpadu dan berkelanjutan.",
    },
];

const TentangKamiFixed = () => {
    const milestoneRef = useRef(null);

    useEffect(() => {
        const scrollInterval = setInterval(() => {
            const el = milestoneRef.current;
            if (!el) return;

            const maxScrollLeft = el.scrollWidth - el.clientWidth;

            if (el.scrollLeft >= maxScrollLeft) {
                el.scrollTo({ left: 0, behavior: "smooth" });
            } else {
                el.scrollBy({ left: 300, behavior: "smooth" });
            }
        }, 3000);

        return () => clearInterval(scrollInterval);
    }, []);

    return (
        <div className="bg-white flex flex-col items-center w-full">
            <Navbar className="fixed top-0 left-0 w-full z-50 shadow-md" />

            {/* Section: Tentang Kami */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="w-full max-w-6xl mt-40 flex flex-col lg:flex-row items-center justify-between px-6"
            >
                <div className="lg:w-1/2 mb-10 lg:mb-0">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Tentang Kami
                    </h2>
                    <p className="text-gray-700 mb-4 text-lg">
                        Menjadi instansi yang unggul dalam pengelolaan
                        transportasi yang berkelanjutan, aman, dan modern, guna
                        mendukung pembangunan dan kesejahteraan masyarakat
                        Tangerang Selatan.
                    </p>
                </div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                    viewport={{ once: true }}
                    className="lg:w-1/2 flex justify-center"
                >
                    <img
                        src={tentangKamiImage}
                        alt="Tentang Kami"
                        className="w-full max-w-md object-contain rounded-lg shadow-lg"
                    />
                </motion.div>
            </motion.div>

            {/* Milestone Section */}
            <div className="w-full max-w-6xl mt-24 px-6 text-black bg-gray-300 py-16 rounded-lg backdrop-blur-3xl shadow-md">
                <h2 className="text-3xl font-bold mb-6 text-center text-[#0B2242]">
                    Misi Kami
                </h2>
                <div
                    ref={milestoneRef}
                    className="overflow-hidden pointer-events-none grid grid-flow-col gap-6 auto-cols-[300px]"
                >
                    {milestoneImages.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.2,
                            }}
                            viewport={{ once: true }}
                            className="bg-white text-gray-800 text-center p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                        >
                            <h4 className="text-xl font-bold mb-4 text-[#0B2242]">
                                Tahap {index + 1}
                            </h4>
                            <p className="text-sm leading-relaxed">
                                {item.text}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Komitmen Section */}
            <div className="w-full max-w-6xl mt-32 text-center">
                <h2 className="bg-blue-100 text-2xl font-semibold text-black py-3 rounded-lg shadow-md">
                    Komitmen Pelayanan
                </h2>
                <p className="mt-4 text-gray-600 px-6">
                    Dinas Perhubungan Tangerang Selatan berupaya memberikan
                    pelayanan terbaik kepada masyarakat dengan mengutamakan
                    transparansi, akuntabilitas, dan responsibilitas...
                </p>
            </div>

            {/* Struktur Organisasi */}
            <div className="w-full max-w-6xl mt-16 text-center">
                <h2 className="bg-blue-100 text-2xl font-semibold text-black py-3 rounded-lg shadow-md">
                    Struktur Organisasi
                </h2>
                <div className="flex justify-center mt-4">
                    <img
                        className="w-full max-w-5xl object-cover shadow-md rounded-lg"
                        alt="Bagan Organisasi"
                        src={baganSegedeGedeAnjing1}
                    />
                </div>
            </div>

            {/* Placeholder Section */}
            <div className="w-full max-w-6xl mt-12 bg-gray-300 text-gray-500 py-16 flex items-center justify-center rounded-lg shadow-md">
                Placeholder Teks Atas
            </div>

            {/* Footer Section */}
            <footer className="w-full bg-blue-900 text-white mt-16 py-6 text-center">
                <div className="max-w-6xl mx-auto">
                    <h3 className="font-semibold text-lg">Kelembagaan</h3>
                    <div className="h-1 w-12 bg-yellow-400 mx-auto my-2"></div>
                    <ul className="text-sm space-y-2">
                        <li className="underline cursor-pointer">
                            Sekretariat
                        </li>
                        <li className="underline cursor-pointer">
                            Bidang - Bidang
                        </li>
                        <li className="underline cursor-pointer">
                            Unit Pelayanan Teknis
                        </li>
                    </ul>
                    <p className="text-sm mt-4">
                        @2024 Dishub Tangsel | All Rights Reserved
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default TentangKamiFixed;
