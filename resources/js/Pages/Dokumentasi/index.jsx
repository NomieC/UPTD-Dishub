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
        image: "/images/bg.png",
    },
    {
        title: "Pelayanan Uji KIR Kendaraan",
        image: "/images/gambar1.jpg",
    },
    {
        title: "Pemasangan Rambu Lalu Lintas",
        image: "/images/bg.png",
    },
    {
        title: "Sosialisasi Keselamatan Berkendara",
        image: "/images/tes.jpg",
    },
    {
        title: "Pemantauan CCTV Lalu Lintas",
        image: "/images/bg.png",
    },
    {
        title: "Kegiatan Operasi Lalu Lintas",
        image: "/images/tes.jpg",
    },
    {
        title: "Apel Pagi Dinas Perhubungan",
        image: "/images/gambar1.jpg",
    },
    {
        title: "Apel Pagi Dinas Perhubungan",
        image: "/images/tes.jpg",
    },
    {
        title: "Apel Pagi Dinas Perhubungan",
        image: "/images/gambar1.jpg",
    },
    {
        title: "Apel Pagi Dinas Perhubungan",
        image: "/images/Tes.jpg",
    },
    {
        title: "Apel Pagi Dinas Perhubungan",
        image: "/images/gambar1.jpg",
    },
    {
        title: "Apel Pagi Dinas Perhubungan",
        image: "/images/tes.jpg",
    },
    {
        title: "Apel Pagi Dinas Perhubungan",
        image: "/images/tes.jpg",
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

            <div className="max-w-7xl mx-auto pt-32 pb-20">
                <h1 className="text-3xl font-bold text-gray-900 text-center mb-12">
                    Dokumentasi Kegiatan Dinas Perhubungan
                </h1>

                {/* Masonry-like layout */}
                <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                    {dokumentasiData.map((item, index) => (
                        <div
                            key={index}
                            className="break-inside-avoid overflow-hidden rounded-lg shadow-md bg-white"
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full object-cover rounded-t-lg"
                            />
                            {/* Optional caption */}
                            {/* <div className="p-2">
                <p className="text-xs text-gray-700">{item.title}</p>
              </div> */}
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Dokumentasi;
