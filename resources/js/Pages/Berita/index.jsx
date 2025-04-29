import React, { useRef } from "react";
import Navbar from "@/Components/Navbar/Navbar";
import CardBerita from "./Components/CardBerita";
import CardVideo from "./Components/CardVideoSection";
import CarouselBerita from "./Components/CarouselBerita";
import Footer from "@/Components/Footer/CallFooter";
import { slideIn, fadeIn, textVariant } from "@/motion";
import { motion } from "framer-motion";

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
    {
        id: 4,
        title: "Kegiatan Donor Darah Massal Digelar di Tangsel",
        image: "/images/debug.jpg",
        excerpt:
            "Ratusan warga ikut serta dalam aksi sosial donor darah di Lapangan Cilenggang...",
        date: "14 April 2025",
        views: 31700,
    },
    {
        id: 5,
        title: "Pelatihan UMKM Digital Disambut Antusias",
        image: "/images/debug.jpg",
        excerpt:
            "Ratusan pelaku usaha mikro mengikuti pelatihan digitalisasi bisnis...",
        date: "13 April 2025",
        views: 548,
    },
    {
        id: 6,
        title: "Kota Tangsel Raih Penghargaan Kota Layak Anak",
        image: "/images/debug.jpg",
        excerpt:
            "Penghargaan ini diraih atas komitmen kota terhadap perlindungan anak...",
        date: "12 April 2025",
        views: 2400,
    },
    {
        id: 7,
        title: "Pembangunan Ruang Terbuka Hijau Ditambah",
        image: "/images/debug.jpg",
        excerpt:
            "Dinas pertamanan meresmikan 3 lokasi RTH baru di kawasan BSD...",
        date: "11 April 2025",
        views: 13400,
    },
    {
        id: 8,
        title: "Pentas Seni Budaya Tangsel Diselenggarakan",
        image: "/images/debug.jpg",
        excerpt:
            "Ribuan penonton hadir dalam pergelaran budaya daerah di Serpong...",
        date: "10 April 2025",
        views: 770,
    },
    {
        id: 9,
        title: "Pelajar Tangsel Juara Olimpiade Sains Nasional",
        image: "/images/debug.jpg",
        excerpt:
            "Siswa SMA Negeri 2 berhasil menyabet medali emas di ajang OSN 2025...",
        date: "9 April 2025",
        views: 9921,
    },
    {
        id: 10,
        title: "Simulasi Penanggulangan Bencana di Ciputat",
        image: "/images/debug.jpg",
        excerpt: "BPBD bersama warga melakukan simulasi evakuasi gempa bumi...",
        date: "8 April 2025",
        views: 150,
    },
    {
        id: 11,
        title: "Tangsel Gelar Festival Kuliner Tradisional",
        image: "/images/debug.jpg",
        excerpt:
            "Festival menghadirkan puluhan UMKM makanan khas dari seluruh nusantara...",
        date: "7 April 2025",
        views: 3267,
    },
    {
        id: 12,
        title: "Infrastruktur Jalan di Tangsel Makin Ditingkatkan",
        image: "/images/debug.jpg",
        excerpt:
            "Pemkot menargetkan peningkatan kualitas jalan utama hingga 30% di tahun ini...",
        date: "6 April 2025",
        views: 8056,
    },
];

const videos = [
    {
        id: 1,
        youtubeId: "loc312oyoOo",
        title: "Penyerahan Kendaraan Patwal Dinas Perhubungan Kota Tangsel",
        description:
            "Wakil Walikota Tangerang Selatan Serahkan Kendaraan Dinas Patwal...",
        thumbnail: "https://img.youtube.com/vi/loc312oyoOo/hqdefault.jpg",
    },
    {
        id: 2,
        youtubeId: "loc312oyoOo",
        title: "Penyerahan Kendaraan Patwal Dinas Perhubungan Kota Tangsel",
        description:
            "Wakil Walikota Tangerang Selatan Serahkan Kendaraan Dinas Patwal...",
        thumbnail: "https://img.youtube.com/vi/loc312oyoOo/hqdefault.jpg",
    },
    {
        id: 3,
        youtubeId: "loc312oyoOo",
        title: "Penyerahan Kendaraan Patwal Dinas Perhubungan Kota Tangsel",
        description:
            "Wakil Walikota Tangerang Selatan Serahkan Kendaraan Dinas Patwal...",
        thumbnail: "https://img.youtube.com/vi/loc312oyoOo/hqdefault.jpg",
    },
    {
        id: 4,
        youtubeId: "abc123XYZ",
        title: "Punya Fidel Bikin Ganteng",
        description: "Program tangsel terbaru dari Dinas...",
        thumbnail: "https://img.youtube.com/vi/abc123XYZ/hqdefault.jpg",
    },
    // ...more video items
];

const Index = ({ latestBerita, featuredBerita }) => {
    return (
        <div className="bg-gray-100 overflow-hidden ">
            <Navbar />
            <div className="bg-gray-100 overflow-hidden md:px-16 lg:px-32 px-4">
                {/* Header */}
                <motion.div
                    variants={textVariant(0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="relative w-full flex justify-center items-center mt-32"
                >
                    <h1 className="text-[80px] ml-32 md:text-[120px] font-cormorant tracking-[1em] text-gray-400 leading-none">
                        BERITA
                    </h1>
                </motion.div>

                {/* Content */}

                <CarouselBerita items={news} />
                <motion.div
                    variants={textVariant(0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto justify-items-center"
                >
                    {news.slice(0, 3).map((item) => (
                        <CardBerita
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
                <CardVideo videos={videos} />
                <motion.div
                    variants={textVariant(0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="relative w-full flex justify-center items-center my-16"
                >
                    <h1 className="text-[80px] ml-32 md:text-[120px] font-cormorant tracking-[1em] text-gray-400 leading-none">
                        BERITA
                    </h1>
                </motion.div>

                <motion.div
                    variants={textVariant(0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto justify-items-center"
                >
                    {news.slice(3, 12).map((item) => (
                        <CardBerita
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
                <div className="h-20" />
            </div>
            <Footer />
        </div>
    );
};

export default Index;
