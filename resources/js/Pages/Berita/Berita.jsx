import React from "react";
import { usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar/Navbar";
import Footer from "@/Components/Footer/CallFooter";
import CardBerita from "./Components/CardBerita";
import { motion } from "framer-motion";
import { textVariant } from "@/motion";

const news = [
    {
        id: 1,
        title: "Berita Terkini: Ekonomi Indonesia Tumbuh Pesat",
        image: "/images/debug.jpg",
        excerpt: "Pertumbuhan ekonomi Indonesia mencatatkan angka positif...",
        date: "17 April 2025",
        views: 2150,
        author: "Admin",
        content: `Ekonomi Indonesia menunjukkan tren positif sepanjang kuartal pertama 2025...`,
    },
    {
        id: 2,
        title: "Teknologi AI Mulai Diadopsi di Sektor Pendidikan",
        image: "/images/debug.jpg",
        excerpt:
            "Sekolah-sekolah mulai mengintegrasikan AI ke dalam kurikulum dan pembelajaran digital...",
        date: "16 April 2025",
        views: 18765,
        author: "Redaksi",
        content: `Penggunaan AI dalam pendidikan membawa dampak signifikan terhadap metode belajar...`,
    },
    {
        id: 3,
        title: "Inovasi Transportasi Publik Ramah Lingkungan",
        image: "/images/debug.jpg",
        excerpt:
            "Pemerintah mulai mengembangkan moda transportasi publik berbasis listrik...",
        date: "15 April 2025",
        views: 925,
        author: "Tim Liputan",
        content: `Berbagai kota mulai mengimplementasikan bus listrik untuk mengurangi emisi karbon...`,
    },
    {
        id: 4,
        title: "Kegiatan Donor Darah Massal Digelar di Tangsel",
        image: "/images/debug.jpg",
        excerpt:
            "Ratusan warga ikut serta dalam aksi sosial donor darah di Lapangan Cilenggang...",
        date: "14 April 2025",
        views: 31700,
    },
];

// const { latestBerita, featuredBerita } = usePage().props;

const selectedBerita = news[0];

const Berita = ({ latestBerita, featuredBerita }) => {
    console.log("Received props:", { latestBerita, featuredBerita });

    return (
        <div className="bg-gray-100 text-gray-800">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2">
                    {/* Breadcrumb */}
                    <nav className="text-sm text-gray-500 mb-6">
                        <a href="#" className="text-blue-600 hover:underline">
                            Dishub Update
                        </a>{" "}
                        &gt;
                        <a
                            href="#"
                            className="text-blue-600 hover:underline mx-1"
                        >
                            Berita
                        </a>{" "}
                        &gt;
                        <span className="font-medium text-gray-700">
                            {selectedBerita.title}
                        </span>
                    </nav>

                    {/* Cover Image */}
                    <img
                        src={selectedBerita.image}
                        alt={selectedBerita.title}
                        className="w-full h-[500px] object-cover rounded-2xl shadow-md mb-8"
                    />

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-extrabold text-center text-blue-600 leading-snug mb-6">
                        {selectedBerita.title}
                    </h1>

                    {/* Meta Info */}
                    <div className="flex flex-col sm:flex-row justify-center gap-8 text-sm text-gray-500 mb-10">
                        <div className="text-center">
                            <p className="uppercase text-xs font-semibold text-gray-400">
                                Dari
                            </p>
                            <p className="font-medium text-blue-700">
                                {selectedBerita.author}
                            </p>
                        </div>
                        <div className="text-center">
                            <p className="uppercase text-xs font-semibold text-gray-400">
                                Tanggal
                            </p>
                            <p className="font-medium text-blue-700">
                                {selectedBerita.date}
                            </p>
                        </div>
                    </div>

                    {/* Content */}
                    <article className="prose prose-lg max-w-none prose-blue prose-img:rounded-xl prose-p:leading-relaxed">
                        {selectedBerita.content.split("\n\n").map((para, i) => (
                            <p key={i}>{para}</p>
                        ))}
                    </article>

                    {/* Share */}
                    <div className="mt-12 border-t pt-6 text-center">
                        <span className="text-sm font-semibold text-gray-600">
                            Bagikan Berita Ini
                        </span>
                        <div className="mt-3 flex justify-center gap-4 text-xl text-blue-600">
                            <a href="#" className="hover:text-blue-800">
                                🌐
                            </a>
                            <a href="#" className="hover:text-blue-800">
                                📘
                            </a>
                            <a href="#" className="hover:text-blue-800">
                                🐦
                            </a>
                            <a href="#" className="hover:text-blue-800">
                                📷
                            </a>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <aside className="space-y-6">
                    <div>
                        <h3 className="text-xl font-bold border-b pb-2 mb-4 text-gray-800">
                            Recent Posts
                        </h3>
                        <div className="space-y-4">
                            {/* {latestBerita.map((berita) => (
                                <div
                                    key={berita.id}
                                    className="bg-white rounded-lg shadow p-4 hover:shadow-md transition"
                                >
                                    <div className="flex gap-4">
                                        <img
                                            src={
                                                "storage/" +
                                                berita.current_version.thumbnail
                                            }
                                            alt={
                                                berita.current_version.thumbnail
                                            }
                                            className="w-16 h-16 object-cover rounded-md"
                                        />
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-800 line-clamp-2">
                                                {berita.current_version.title}
                                            </h4>
                                            <p className="text-xs text-gray-400 mt-1">
                                                {berita.published_at}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))} */}

                            {/* {news.slice(1, 4).map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-lg shadow p-4 hover:shadow-md transition"
                                >
                                    <div className="flex gap-4">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-16 h-16 object-cover rounded-md"
                                        />
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-800 line-clamp-2">
                                                {item.title}
                                            </h4>
                                            <p className="text-xs text-gray-400 mt-1">
                                                {item.date}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))} */}
                        </div>
                    </div>
                </aside>
            </main>

            {/* Related Berita */}
            <section className="bg-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Berita Terkait
                    </h2>
                    <motion.div
                        variants={textVariant(0.2)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.25 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {news
                            .filter((item) => item.id !== selectedBerita.id)
                            .map((item) => (
                                <CardBerita
                                    key={item.id}
                                    title={item.title}
                                    image={item.image}
                                    excerpt={item.excerpt}
                                    date={item.date}
                                    views={item.views}
                                    onClick={() =>
                                        console.log(`Berita ID: ${item.id}`)
                                    }
                                />
                            ))}
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Berita;
