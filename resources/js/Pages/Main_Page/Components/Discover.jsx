import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/motion";
import Carousel from "../../Berita/Components/CarouselBerita";
import Berita from "../../Berita/Components/CardBerita";

const news = [
    {
        id: 1,
        title: "Berita Terkini: Ekonomi Indonesia Tumbuh Pesat",
        image: "/images/debug.jpg",
        excerpt: "Pertumbuhan ekonomi Indonesia mencatatkan angka positif...",
        date: "17 April 2025",
        views: 2150,
    },
    {
        id: 2,
        title: "Teknologi AI Mulai Diadopsi di Sektor Pendidikan",
        image: "/images/debug.jpg",
        excerpt:
            "Sekolah-sekolah mulai mengintegrasikan AI ke dalam kurikulum dan pembelajaran digital...",
        date: "16 April 2025",
        views: 18765,
    },
    {
        id: 3,
        title: "Inovasi Transportasi Publik Ramah Lingkungan",
        image: "/images/debug.jpg",
        excerpt:
            "Pemerintah mulai mengembangkan moda transportasi publik berbasis listrik...",
        date: "15 April 2025",
        views: 925,
    },
]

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
                    <a href="/berita" className="text-sm text-yellow-500">
                        VIEW MORE NEWS &rarr;
                    </a>
                </motion.div>

                {/* Main News */}
                <motion.div
                    variants={fadeIn("up", "tween", 0.2, 0.75)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <Carousel items={news} />
                </motion.div>

                {/* Sub News */}
                <motion.div
                    variants={fadeIn("up", "tween", 0.2, 0.75)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto justify-items-center"
                >
                    {news.slice(0,3).map((item) => (
                        <Berita
                            key={item.id}
                            title={item.title}
                            image={item.image}
                            excerpt={item.excerpt}
                            date={item.date}
                            views={item.views}
                            onClick={() => console.log(`Berita ID: ${item.id}`)}
                        />
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Discover;
