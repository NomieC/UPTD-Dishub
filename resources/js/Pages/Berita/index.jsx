import React, { useRef } from "react";
import Navbar from "@/Components/Navbar/Navbar";
import CardBerita from "./Components/CardBerita";
import CardVideo from "./Components/CardVideoSection";
import CarouselBerita from "./Components/CarouselBerita";
import Footer from "@/Components/Footer/CallFooter";
import { slideIn, fadeIn, textVariant } from "@/motion";
import { motion } from "framer-motion";
import { usePage } from "@inertiajs/react"; // <= ini penting

// const videos = [
//     {
//         id: 1,
//         youtubeId: "hdyvp4_35_0?si",
//         title: "Penyerahan Kendaraan Patwal Dinas Perhubungan Kota Tangsel",
//         description:
//             "Wakil Walikota Tangerang Selatan Serahkan Kendaraan Dinas Patwal...",
//         thumbnail: "https://img.youtube.com/vi/hdyvp4_35_0?si/hqdefault.jpg",
//     },
//     {
//         id: 2,
//         youtubeId: "rxHDtJ5ilVM?si",
//         title: "Penyerahan Kendaraan Patwal Dinas Perhubungan Kota Tangsel",
//         description:
//             "Wakil Walikota Tangerang Selatan Serahkan Kendaraan Dinas Patwal...",
//         thumbnail: "https://img.youtube.com/vi/rxHDtJ5ilVM?si/hqdefault.jpg",
//     },
//     {
//         id: 3,
//         youtubeId: "loc312oyoOo",
//         title: "Penyerahan Kendaraan Patwal Dinas Perhubungan Kota Tangsel",
//         description:
//             "Wakil Walikota Tangerang Selatan Serahkan Kendaraan Dinas Patwal...",
//         thumbnail: "https://img.youtube.com/vi/loc312oyoOo/hqdefault.jpg",
//     },
//     {
//         id: 4,
//         youtubeId: "abc123XYZ",
//         title: "Punya Fidel Bikin Ganteng",
//         description: "Program tangsel terbaru dari Dinas...",
//         thumbnail: "https://img.youtube.com/vi/abc123XYZ/hqdefault.jpg",
//     },
//     // ...more video items
// ];

const Index = () => {
    const { latestBerita, featuredBerita, videos } = usePage().props;

    console.log(videos);

    return (
        <div className="bg-gray-100 overflow-hidden ">
            <Navbar />
            <div className="bg-gray-100 overflow-hidden md:px-16 lg:px-32 px-4 mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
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

                <CarouselBerita />
                <motion.div
                    variants={textVariant(0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto justify-items-center"
                >
                    {latestBerita.slice(0, 3).map((item) => (
                        <CardBerita
                            key={item.id}
                            title={item.current_version.title}
                            image={"storage/" + item.current_version.thumbnail}
                            excerpt={item.current_version.excerpt}
                            date={item.publish_at}
                            views={item.views}
                            href={`/berita/${item.current_slug.slug}`}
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
                    {latestBerita.slice(3, 12).map((item) => (
                        <CardBerita
                            key={item.id}
                            title={item.current_version.title}
                            image={"storage/" + item.current_version.thumbnail}
                            excerpt={item.current_version.excerpt}
                            date={item.publish_at}
                            views={item.views}
                            href={`/${item.current_slug.slug}`}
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
