import GuestLayout from "@/Layouts/GuestLayout";
import React, { useEffect, useRef, useState } from "react";

import CardBerita from "./Components/CardBerita";
import CardVideo from "./Components/CardVideoSection";
import CarouselBerita from "./Components/CarouselBerita";

import { slideIn, fadeIn, textVariant } from "@/motion";
import { motion } from "framer-motion";
import { usePage } from "@inertiajs/react"; // <= ini penting
import { fetchFeaturedBerita, fetchRecentBerita } from "@/api/berita";
import { fetchFeaturedBerita, fetchRecentBerita } from "@/api/berita";

const Index = () => {
    // const { latestBerita, featuredBerita, videos } = usePage().props;
    const [latestBerita, setLatestBerita] = useState([]);
    const [featuredBerita, setFeaturedBerita] = useState([]);
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        const loadData = async () => {
            try {
                const [latestRes, featuredRes, videosRes] = await Promise.all([
                    fetchRecentBerita(),
                    fetchFeaturedBerita(),
                    axios.get("/api/youtube-videos"),
                ]);

                setLatestBerita(latestRes.data);
                setFeaturedBerita(featuredRes.data);
                setVideos(videosRes.data.data);
            } catch (error) {
                console.error("Failed to fetch index data:", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);
    // const { latestBerita, featuredBerita, videos } = usePage().props;
    const [latestBerita, setLatestBerita] = useState([]);
    const [featuredBerita, setFeaturedBerita] = useState([]);
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        const loadData = async () => {
            try {
                const [latestRes, featuredRes, videosRes] = await Promise.all([
                    fetchRecentBerita(),
                    fetchFeaturedBerita(),
                    axios.get("/api/youtube-videos"),
                ]);

                setLatestBerita(latestRes.data);
                setFeaturedBerita(featuredRes.data);
                setVideos(videosRes.data.data);
            } catch (error) {
                console.error("Failed to fetch index data:", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    return (
        <GuestLayout>
            <div className="bg-gray-100 overflow-hidden ">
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

                    <CarouselBerita
                        featuredBerita={featuredBerita}
                        latestBerita={latestBerita}
                    />
                    <motion.div
                        variants={textVariant(0.2)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.25 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto justify-items-center"
                    >
                        {latestBerita.map((item) => (
                            <CardBerita
                                key={item.id}
                                title={item.title}
                                image={`/storage/${item.thumbnail}`}
                                date={item.publish_at}
                                views={item.views}
                                href={`/berita/${item.slug}`}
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
                                title={item.title}
                                image={"storage/" + item.thumbnail}
                                // excerpt={item.current_version.excerpt}
                                date={item.publish_at}
                                views={item.views}
                                href={`/berita/${item.slug}`}
                            />
                        ))}
                    </motion.div>
                    <div className="h-20" />
                </div>
            </div>
        </GuestLayout>
    );
};

export default Index;
