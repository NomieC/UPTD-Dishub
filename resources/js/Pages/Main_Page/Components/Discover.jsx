import React from "react";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "@/motion"; // sudah benar, import dua
import Carousel from "../../Berita/Components/CarouselBerita";
import CardBerita from "../../Berita/Components/CardBerita";
import { usePage } from "@inertiajs/react";

const Discover = () => {
    const { latestBerita, featuredBerita } = usePage().props;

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

                {/* Main News (Featured Berita) */}
                <motion.div
                    variants={fadeIn("up", "tween", 0.2, 0.75)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <Carousel items={featuredBerita} />
                </motion.div>

                {/* Sub News (Latest Berita) */}
                <motion.div
                    variants={textVariant(0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto justify-items-center mt-10"
                >
                    {latestBerita.slice(0, 3).map((item) => (
                        <CardBerita
                            key={item.id}
                            title={item.current_version.title}
                            image={"/storage/" + item.current_version.thumbnail}
                            excerpt={item.current_version.excerpt}
                            date={item.published_at?.substring(0, 10)}
                            views={item.views}
                            href={`/berita/${item.current_slug.slug}`}
                        />
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Discover;
