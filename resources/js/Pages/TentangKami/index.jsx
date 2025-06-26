import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import GuestLayout from "@/Layouts/GuestLayout";

const baganSegedeGedeAnjing1 = "/images/Bagan dishub.png";
const tentangKamiImage = "/images/gambar1.jpg";

// Alur Booking: Tanpa gradasi, pakai warna solid biru
const milestoneSteps = [
    {
        text: "Pemohon masuk ke halaman Website: http://bookir.tangerangselatankota.go.id/",
        bgColor: "bg-[#0C4474]",
    },
    {
        text: "Pemohon menginputkan nomor uji kendaraan, rencana tanggal pengujian dan sesi pengujian",
        bgColor: "bg-[#0C4474]",
    },
    {
        text: "Pemohon melakukan pembayaran biaya uji melalui QRIS atau Virtual Account yang muncul pada aplikasi",
        bgColor: "bg-[#0C4474]",
    },
    {
        text: "Setelah pembayaran diterima, aplikasi akan mengeluarkan kode booking dalam bentuk QRCODE",
        bgColor: "bg-[#0C4474]",
    },
    {
        text: "Pada tanggal pengujian yang sudah ditentukan pemohon datang ke gedung pengujian UPTD PKB Dishub Tangsel dan melakukan check in dengan scan QRCODE booking online",
        bgColor: "bg-[#0C4474]",
    },
    {
        text: "Pemohon masuk ke gedung pengujian untuk melakukan uji kendaraan",
        bgColor: "bg-[#0C4474]",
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
        }, 4000);

        return () => clearInterval(scrollInterval);
    }, []);

    return (
        <GuestLayout>
            <div className="bg-gray-100 overflow-hidden ">
                {/* Section: Tentang Kami */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="mx-auto w-full max-w-6xl mt-40 flex flex-col lg:flex-row justify-between px-6"
                >
                    <div className="lg:w-1/2 mb-10 lg:mb-0">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            Tentang Kami
                        </h2>
                        <p className="text-gray-700 mb-4 text-lg">
                            Menjadi instansi yang unggul dalam pengelolaan
                            transportasi yang berkelanjutan, aman, dan modern,
                            guna mendukung pembangunan dan kesejahteraan
                            masyarakat Tangerang Selatan.
                        </p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                            delay: 0.3,
                        }}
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

                {/* Alur Booking Section */}
                <div className="mx-auto w-full max-w-6xl mt-24 px-6 py-16 rounded-3xl bg-white shadow-xl border border-gray-200">
                    <h2 className="text-4xl font-bold mb-10 text-center text-gray-900">
                        Alur Booking Pengujian Kendaraan
                    </h2>
                    <div
                        ref={milestoneRef}
                        className="overflow-x-auto grid grid-flow-col gap-6 auto-cols-[300px] px-2 no-scrollbar"
                    >
                        {milestoneSteps.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                                viewport={{ once: true }}
                                className={`${item.bgColor} text-white text-left p-6 rounded-xl shadow-lg hover:scale-105 transform transition-all duration-300`}
                            >
                                <h4 className="text-3xl font-bold mb-4">
                                    {index + 1}
                                </h4>
                                <p className="text-sm leading-relaxed">
                                    {item.text}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Komitmen Pelayanan */}
                <div className="mx-auto w-full max-w-6xl mt-32 text-center px-6">
                    <h2 className="inline-block bg-white text-gray-900 text-2xl font-semibold px-4 py-2 rounded-md shadow-md -mb-4 relative z-10">
                        Komitmen Pelayanan
                    </h2>
                    <div className="relative group mt-6">
                        <div className="bg-white text-black py-10 px-8 rounded-2xl shadow-lg text-left leading-relaxed border-2 border-gray-200 transition-all duration-300 transform group-hover:scale-105 group-hover:z-20 group-hover:shadow-2xl">
                            <p>
                                Dinas Perhubungan Tangerang Selatan berupaya
                                memberikan pelayanan terbaik kepada masyarakat
                                dengan mengutamakan transparansi, akuntabilitas,
                                dan responsivitas.
                            </p>
                            <p className="mt-4">
                                Melalui dedikasi dan kerja keras, Dinas
                                Perhubungan Tangerang Selatan terus berinovasi
                                untuk menghadirkan solusi transportasi yang
                                dapat mendukung perkembangan Tangerang Selatan
                                secara regional dan nasional.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Struktur Organisasi */}
                <div className="mx-auto w-full max-w-6xl mt-16 text-center">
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
            </div>
        </GuestLayout>
    );
};

export default TentangKamiFixed;
