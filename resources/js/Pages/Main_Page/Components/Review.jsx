import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";

// Fungsi animasi sederhana
const textVariant = (delay = 0) => ({
    hidden: { opacity: 0, y: 40 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            delay,
        },
    },
});

// Dummy data review dengan avatar
const reviews = [
    {
        id: 1,
        name: "Ayu Lestari",
        role: "Mahasiswa",
        reviews: "10 Reviews",
        photos: "5 Photos",
        rating: 5,
        time: "2 minggu lalu",
        comment: "Pelayanan cepat dan memuaskan. Sangat direkomendasikan!",
        avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
        id: 2,
        name: "Budi Santoso",
        role: "Karyawan Swasta",
        reviews: "3 Reviews",
        photos: "1 Photo",
        rating: 4,
        time: "1 bulan lalu",
        comment: "Sangat membantu dalam menyelesaikan masalah saya.",
        avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
        id: 3,
        name: "Citra Dewi",
        role: "Ibu Rumah Tangga",
        reviews: "7 Reviews",
        photos: "3 Photos",
        rating: 5,
        time: "3 minggu lalu",
        comment: "Ramah dan profesional. Akan kembali lagi.",
        avatar: "https://i.pravatar.cc/150?img=3",
    },
    {
        id: 4,
        name: "Daniel Hakim",
        role: "Pengusaha",
        reviews: "15 Reviews",
        photos: "6 Photos",
        rating: 4,
        time: "2 hari lalu",
        comment: "Sangat puas dengan hasil kerjanya. Tepat waktu dan detail.",
        avatar: "https://i.pravatar.cc/150?img=4",
    },
    {
        id: 5,
        name: "Eka Putra",
        role: "Guru",
        reviews: "5 Reviews",
        photos: "2 Photos",
        rating: 3,
        time: "1 minggu lalu",
        comment: "Cukup baik, namun masih bisa ditingkatkan.",
        avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
        id: 6,
        name: "Farah Anisa",
        role: "Content Creator",
        reviews: "20 Reviews",
        photos: "10 Photos",
        rating: 5,
        time: "4 hari lalu",
        comment: "Sangat menyenangkan bekerja dengan tim ini!",
        avatar: "https://i.pravatar.cc/150?img=6",
    },
];

const Review = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        if (currentIndex + 4 < reviews.length) {
            setCurrentIndex(currentIndex + 4);
        }
    };

    const handlePrev = () => {
        if (currentIndex - 4 >= 0) {
            setCurrentIndex(currentIndex - 4);
        }
    };

    return (
        <div className="flex flex-col items-center px-4 py-16 bg-gray-100 min-h-screen">
            {/* Judul */}
            <motion.h1
                variants={textVariant(0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="text-3xl md:text-4xl font-extrabold text-blue-700 mb-6 text-center"
            >
                Apa Kata Mereka Tentang Kami?
            </motion.h1>

            {/* Indikator jendela */}
            <div className="w-full max-w-6xl mb-2 flex justify-start">
                <div className="flex items-center p-2 rounded-xl shadow-inner bg-white/70 backdrop-blur-md">
                    {["#ff605c", "#ffbd44", "#00ca4e"].map((color, i) => (
                        <div key={i} className="px-1">
                            <span
                                className="inline-block w-2.5 h-2.5 rounded-full shadow-sm"
                                style={{ backgroundColor: color }}
                            ></span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Container Review */}
            <div className="relative w-full max-w-6xl p-6 bg-white/90 rounded-3xl shadow-xl backdrop-blur-lg">
                <div className="relative flex items-center">
                    {/* Tombol Kiri */}
                    <button
                        onClick={handlePrev}
                        className="absolute left-[-50px] bg-white p-3 rounded-full shadow-md transition-transform hover:scale-110 disabled:opacity-30"
                        disabled={currentIndex === 0}
                    >
                        <FaChevronLeft />
                    </button>

                    {/* Konten Carousel */}
                    <motion.div
                        variants={textVariant(0.2)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
                    >
                        {reviews
                            .slice(currentIndex, currentIndex + 4)
                            .map((review) => (
                                <motion.div
                                    key={review.id}
                                    whileHover={{ scale: 1.02 }}
                                    className="bg-white rounded-2xl shadow-lg p-6 flex flex-col transition-all"
                                >
                                    <div className="flex items-center space-x-4">
                                        <img
                                            src={review.avatar}
                                            alt={`Foto dari ${review.name}`}
                                            className="w-12 h-12 rounded-full object-cover"
                                        />
                                        <div>
                                            <p className="font-semibold text-gray-800">
                                                {review.name}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {review.role} • {review.reviews}{" "}
                                                • {review.photos}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-3 text-yellow-500 text-lg">
                                        {"★".repeat(review.rating)}
                                        {"☆".repeat(5 - review.rating)}
                                    </div>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {review.time}
                                    </p>
                                    <p className="mt-3 text-gray-700">
                                        {review.comment}
                                    </p>
                                </motion.div>
                            ))}
                    </motion.div>

                    {/* Tombol Kanan */}
                    <button
                        onClick={handleNext}
                        className="absolute right-[-50px] bg-white p-3 rounded-full shadow-md transition-transform hover:scale-110 disabled:opacity-30"
                        disabled={currentIndex + 4 >= reviews.length}
                    >
                        <FaChevronRight />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Review;
