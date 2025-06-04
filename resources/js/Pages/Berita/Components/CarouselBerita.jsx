import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePage } from "@inertiajs/react";

// Variants untuk animasi masuk/keluar slide
const slideVariants = {
    enter: (direction) => ({
        x: direction > 0 ? 300 : -300,
        opacity: 0,
        position: "absolute",
    }),
    center: { x: 0, opacity: 1, position: "relative" },
    exit: (direction) => ({
        x: direction < 0 ? 300 : -300,
        opacity: 0,
        position: "absolute",
    }),
};

export default function CarouselBerita() {
    const { featuredBerita, latestBerita } = usePage().props;
    // console.log("Featured berita:", featuredBerita);

    // Kalau featured kosong, fallback ke latest
    const items =
        Array.isArray(featuredBerita) && featuredBerita.length > 0
            ? featuredBerita
            : Array.isArray(latestBerita)
            ? latestBerita.slice(0, 5)
            : [];

    const [[currentIndex, direction], setIndex] = useState([0, 0]);

    // Auto slide setiap 8 detik
    useEffect(() => {
        const interval = setInterval(() => paginate(1), 8000);
        return () => clearInterval(interval);
    }, [currentIndex, items.length]);

    const paginate = (dir) => {
        setIndex([(currentIndex + dir + items.length) % items.length, dir]);
    };

    const truncate = (text, maxWords) => {
        if (!text) return "";
        const words = text.split(" ");
        return words.length > maxWords
            ? words.slice(0, maxWords).join(" ") + "…"
            : text;
    };

    if (!items.length) return null; // Kalau tetap kosong, tidak render apa-apa

    const current = items[currentIndex];

    return (
        <div className="relative h-[250px] md:h-[350px] lg:h-[450px] overflow-hidden mb-16 rounded-2xl shadow-lg">
            <AnimatePresence initial={false} custom={direction}>
                <motion.div
                    key={current.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        x: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.3 },
                    }}
                    className="w-full h-full"
                >
                    {/* Background Image */}
                    <img
                        src={`/storage/${current.current_version.thumbnail}`}
                        alt={current.current_version.title}
                        className="w-full h-full object-cover rounded-2xl"
                    />

                    {/* Overlay Content */}
                    <div className="absolute inset-0 bg-black/50 flex items-center p-6 md:p-10 rounded-2xl">
                        <div className="max-w-xl text-white">
                            <h2 className="text-2xl md:text-4xl font-bold mb-3">
                                {current.current_version.title}
                            </h2>
                            <p className="line-clamp-3 mb-5">
                                {truncate(current.current_version.excerpt, 12)}
                            </p>
                            <a
                                href={`/berita/${current.current_slug.slug}`}
                                className="inline-block bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-200 transition"
                            >
                                Selengkapnya
                            </a>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Tombol Prev/Next */}
            <button
                onClick={() => paginate(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 text-white p-2 rounded-full z-20"
            >
                ‹
            </button>
            <button
                onClick={() => paginate(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/60 text-white p-2 rounded-full z-20"
            >
                ›
            </button>

            {/* Indikator Titik */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {items.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIndex([i, i > currentIndex ? 1 : -1])}
                        className={`w-2 h-2 rounded-full ${
                            i === currentIndex ? "bg-white" : "bg-gray-500/60"
                        } transition`}
                    />
                ))}
            </div>
        </div>
    );
}
