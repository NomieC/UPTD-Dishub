import React, { useState } from "react";
import Navbar from "@/Components/Navbar/Navbar";
import Footer from "@/Components/Footer/CallFooter";
import { Head } from "@inertiajs/react";

const dokumentasiData = [
    {
        title: "Kantor Dinas Perhubungan",
        image: "/images/Dishub 1.webp",
    },
    {
        title: "Gedung Dinas Perhubungan Tangsel",
        image: "/images/Dishub 2.webp",
    },
    {
        title: "Pelayanan Uji KIR Kendaraan",
        image: "/images/Dishub 3.webp",
    },
    {
        title: "Pemeriksaan Kendaraan ",
        image: "/images/Dishub 4.webp",
    },
    {
        title: "Proses Pengecekan Kendaraan",
        image: "/images/Dishub 5.webp",
    },
    {
        title: "Pengecekan Kondisi Ban",
        image: "/images/Dishub 6.webp",
    },
    {
        title: "Pemeriksaan Ban Kendaraan",
        image: "/images/Dishub 7.webp",
    },
    {
        title: "Inspeksi Kendaraan ",
        image: "/images/Dishub 8.webp",
    },
    {
        title: "Mesin Pemeriksaan Kendaraan",
        image: "/images/Dishub 9.webp",
    },
    {
        title: "Area Pemeriksaan Kendaraan",
        image: "/images/Dishub 10.webp",
    },
    {
        title: "Lokasi Pemeriksaan Kendaraan",
        image: "/images/Dishub 11.webp",
    },
    {
        title: "Kendaraan Masuk Area Uji KIR",
        image: "/images/Dishub 12.webp",
    },
    {
        title: "Lapangan Antrian Kendaraan",
        image: "/images/Dishub 13.webp",
    },
    {
        title: "Kantor Pendaftaran Uji KIR",
        image: "/images/Dishub 14.webp",
    },
    {
        title: "Area Parkir Bus",
        image: "/images/Dishub 15.webp",
    },
    {
        title: "Parkiran Bus Uji KIR",
        image: "/images/Dishub 16.webp",
    },
    {
        title: "Antrian Masuk Pemeriksaan Kendaraan",
        image: "/images/Dishub 17.webp",
    },
    {
        title: "Lapangan Antrian Kendaraan",
        image: "/images/Dishub 18.webp",
    },
];

const Dokumentasi = () => {
    const [selectedItem, setSelectedItem] = useState(null);

    const openImage = (item) => setSelectedItem(item);
    const closeModal = () => setSelectedItem(null);

    return (
        <div className="bg-gray-100 min-h-screen">
            <Head title="Dokumentasi" />
            <Navbar />

            <div className="max-w-7xl mx-auto pt-28 pb-16 px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 text-center mb-12">
                    Dokumentasi Kegiatan Dinas Perhubungan
                </h1>

                {/* Masonry layout */}
                <div className="columns-2 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                    {dokumentasiData.map((item, index) => (
                        <div
                            key={index}
                            className="break-inside-avoid overflow-hidden rounded-lg shadow-md bg-white cursor-pointer"
                            onClick={() => openImage(item)}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-auto object-cover"
                            />
                            <div className="p-2">
                                <p className="text-sm text-gray-700 font-medium text-center">
                                    {item.title}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {selectedItem && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center px-4"
                    onClick={closeModal}
                >
                    <div
                        className="relative bg-white rounded-lg w-full max-w-md sm:max-w-2xl mx-auto overflow-y-auto max-h-[90vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="absolute top-4 right-4 text-gray-700 text-3xl font-bold"
                            onClick={closeModal}
                        >
                            &times;
                        </button>
                        <img
                            src={selectedItem.image}
                            alt={selectedItem.title}
                            className="w-full h-auto object-contain max-h-[60vh] rounded-t-lg"
                        />
                        <div className="p-4 border-t border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-800">
                                {selectedItem.title}
                            </h2>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default Dokumentasi;
