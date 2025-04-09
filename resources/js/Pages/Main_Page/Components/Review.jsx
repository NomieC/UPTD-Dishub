import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const reviews = [
    {
        id: 1,
        name: "Gaung Persada",
        role: "Local Guide",
        reviews: "13 Ulasan",
        photos: "4 foto",
        rating: 5,
        time: "2 tahun lalu",
        comment:
            "Terima kasih Bapak-bapak dishub Tangsel yang telah mengatur lalu lintas setiap harinya",
    },
    {
        id: 2,
        name: "Fidel",
        role: "Local Guide",
        reviews: "10 Ulasan",
        photos: "2 foto",
        rating: 4,
        time: "1 tahun lalu",
        comment: "Pelayanan sangat baik.",
    },
    {
        id: 3,
        name: "Owen",
        role: "Local Guide",
        reviews: "8 Ulasan",
        photos: "3 foto",
        rating: 5,
        time: "3 tahun lalu",
        comment: "Sangat membantu dalam mengatur lalu lintas.",
    },
    {
        id: 4,
        name: "Athar",
        role: "Local Guide",
        reviews: "15 Ulasan",
        photos: "5 foto",
        rating: 4,
        time: "6 bulan lalu",
        comment: "Respon cepat dan sigap.",
    },
    {
        id: 5,
        name: "Dummy User 4",
        role: "Local Guide",
        reviews: "20 Ulasan",
        photos: "6 foto",
        rating: 5,
        time: "1 tahun lalu",
        comment: "Layanan yang sangat memuaskan!",
    },
    {
        id: 6,
        name: "Dummy User 5",
        role: "Local Guide",
        reviews: "5 Ulasan",
        photos: "1 foto",
        rating: 4,
        time: "2 tahun lalu",
        comment: "Membantu sekali.",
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
        <div className="flex flex-col items-center p-8 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold mb-4">Kata Customer Kami</h1>
            <div className="relative w-full max-w-4xl flex items-center">
                {/* Tombol Kiri */}
                <button
                    onClick={handlePrev}
                    className="absolute left-[-60px] bg-white p-3 rounded-full shadow-md transition-transform hover:scale-110 disabled:opacity-50"
                    disabled={currentIndex === 0}
                >
                    <FaChevronLeft />
                </button>

                {/* Grid Review */}
                <div className="grid grid-cols-2 gap-4 w-full">
                    {reviews
                        .slice(currentIndex, currentIndex + 4)
                        .map((review) => (
                            <div
                                key={review.id}
                                className="bg-white shadow-lg rounded-lg p-4 flex flex-col"
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                                    <div>
                                        <p className="font-bold">
                                            {review.name}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {review.role} • {review.reviews} •{" "}
                                            {review.photos}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-2 text-yellow-500">
                                    {"★".repeat(review.rating)}
                                    {"☆".repeat(5 - review.rating)}
                                </div>
                                <p className="text-sm text-gray-600">
                                    {review.time}
                                </p>
                                <p className="mt-2">{review.comment}</p>
                            </div>
                        ))}
                </div>

                {/* Tombol Kanan */}
                <button
                    onClick={handleNext}
                    className="absolute right-[-60px] bg-white p-3 rounded-full shadow-md transition-transform hover:scale-110 disabled:opacity-50"
                    disabled={currentIndex + 4 >= reviews.length}
                >
                    <FaChevronRight />
                </button>
            </div>
        </div>
    );
};

export default Review;
