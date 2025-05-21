import React from "react";
import Navbar from "@/Components/Navbar/Navbar";
import Footer from "@/Components/Footer/CallFooter";

const dokumentasiData = [
    {
        title: "Kegiatan Lapangan Dinas Perhubungan",
        image: "/images/gambar1.jpg",
    },
    {
        title: "Anggota Dinas Perhubungan Tangerang Selatan",
        image: "/images/walid.png",
    },
    {
        title: "Pelayanan Uji KIR Kendaraan",
        image: "/images/logo.png",
    },
    {
        title: "Pemasangan Rambu Lalu Lintas",
        image: "/images/bg.png",
    },
    {
        title: "Sosialisasi Keselamatan Berkendara",
        image: "/images/logo.png",
    },
    {
        title: "Pemantauan CCTV Lalu Lintas",
        image: "/images/bg.png",
    },
    {
        title: "Kegiatan Operasi Lalu Lintas",
        image: "/images/walid.png",
    },
    {
        title: "Apel Pagi Dinas Perhubungan",
        image: "/images/gambar1.jpg",
    },
];

const Dokumentasi = () => {
    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
                <h1 className="text-3xl font-bold text-gray-900 text-center mb-12">
                    Dokumentasi Kegiatan Dinas Perhubungan
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {dokumentasiData.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-4">
                                <h3 className="text-sm font-semibold text-gray-800">
                                    {item.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Dokumentasi;
