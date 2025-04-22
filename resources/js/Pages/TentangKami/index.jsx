import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Navbar from "@/Components/Navbar/Navbar";

const baganSegedeGedeAnjing1 = "/images/bagan-segede-gede-anjing-1.png";
const tentangKamiImage = "/images/gambar1.jpg";

const milestoneImages = [
    {
        text: "Meningkatkan Kualitas Infrastruktur Transportasi: Mengembangkan dan memelihara infrastruktur transportasi darat, laut, dan udara yang memadai untuk menunjang mobilitas masyarakat dan pertumbuhan ekonomi.",
        gradient: "from-purple-500 to-teal-500",
    },
    {
        text: "Menyediakan Layanan Transportasi yang Aman dan Nyaman: Menerapkan standar keselamatan dan kenyamanan dalam seluruh moda transportasi untuk menciptakan pengalaman perjalanan yang positif bagi masyarakat.",
        gradient: "from-pink-500 to-yellow-500",
    },
    {
        text: "Mengoptimalkan Penggunaan Teknologi dalam Transportasi: Mendorong inovasi teknologi dalam pengelolaan transportasi untuk meningkatkan efisiensi dan aksesibilitas layanan.",
        gradient: "from-green-400 to-blue-500",
    },
    {
        text: "Meningkatkan Kesadaran Keselamatan Berlalu Lintas: Melaksanakan program edukasi dan kampanye keselamatan transportasi untuk mengurangi kecelakaan dan meningkatkan kepatuhan terhadap peraturan lalu lintas.",
        gradient: "from-red-400 to-orange-500",
    },
    {
        text: "Mengembangkan Kerja Sama dengan Stakeholder: Menjalin kemitraan strategis dengan instansi pemerintah, swasta, dan masyarakat dalam rangka memperkuat sistem transportasi yang terpadu dan berkelanjutan.",
        gradient: "from-indigo-400 to-cyan-400",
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
        <div className="bg-grey-100 flex flex-col items-center w-full">
            <Navbar className="fixed top-0 left-0 w-full z-50 shadow-md" />

            {/* Section: Tentang Kami */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="w-full max-w-6xl mt-40 flex flex-col lg:flex-row justify-between px-6"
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
            <div className="w-full max-w-6xl mt-24 px-6 py-16 rounded-3xl bg-gradient-to-br from-blue-50 to-purple-100 shadow-2xl border border-blue-200">
                <h2 className="text-4xl font-bold mb-10 text-center text-gray-900">
                    Misi Kami
                </h2>
                <div
                    ref={milestoneRef}
                    className="overflow-x-auto grid grid-flow-col gap-8 auto-cols-[320px] px-2 no-scrollbar white-space-nowrap"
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
                            className={`bg-gradient-to-br ${item.gradient} text-white text-center p-6 rounded-2xl shadow-2xl border-2 border-white hover:scale-105 transform transition-all duration-300`}
                        >
                            <h4 className="text-xl font-bold mb-4">
                                Tahap {index + 1}
                            </h4>
                            <p className="text-sm leading-relaxed">
                                {item.text}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Komitmen Pelayanan */}
            <div className="w-full max-w-6xl mt-32 text-center px-6">
                <h2 className="inline-block bg-white text-gray-900 text-2xl font-semibold px-4 py-2 rounded-md shadow-md -mb-4 relative z-10">
                    Komitmen Pelayanan
                </h2>
                <div className="relative bg-[#0B3D6E] text-white mt-6 py-10 px-8 rounded-2xl shadow-lg text-left leading-relaxed">
                    <p>
                        Dinas Perhubungan Tangerang Selatan berupaya memberikan
                        pelayanan terbaik kepada masyarakat dengan mengutamakan
                        transparansi, akuntabilitas, dan responsivitas.
                    </p>
                    <p className="mt-4">
                        Melalui dedikasi dan kerja keras, Dinas Perhubungan
                        Tangerang Selatan terus berinovasi untuk menghadirkan
                        solusi transportasi yang dapat mendukung perkembangan
                        Tangerang Selatan secara regional dan nasional.
                    </p>
                </div>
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
