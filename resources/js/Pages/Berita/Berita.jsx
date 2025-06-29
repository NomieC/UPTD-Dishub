import React, { useEffect, useState } from "react";
import { usePage, Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar/Navbar";
import Footer from "@/Components/Footer/CallFooter";
import CardBerita from "./Components/CardBerita";
import { motion } from "framer-motion";
import { textVariant } from "@/motion";
import { TrackView } from "./Components/TrackView";
import DOMPurify from "dompurify";
import {
    fetchFeaturedBerita,
    fetchRecentBerita,
    fetchRelatedBerita,
} from "@/api/berita";
import { set } from "lodash";

const Berita = () => {
    const { berita, slug, seo } = usePage().props;
    const content = JSON.parse(berita.content || "[]");
    const [featuredBerita, setFeaturedBerita] = useState([]);
    const [recentBerita, setRecentBerita] = useState([]);
    const [relatedBerita, setRelatedBerita] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [recent, featured, related] = await Promise.all([
                    fetchRecentBerita({ exceptId: berita.id }),
                    fetchFeaturedBerita({ exceptId: berita.id }),
                    fetchRelatedBerita({ articleId: berita.id }),
                ]);

                setFeaturedBerita(featured.data);
                setRecentBerita(recent.data);
                setRelatedBerita(related.data);
            } catch (error) {
                console.error("Error fetching berita:", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    // console.log("Featured Berita:", relatedBerita);
    // console.log("Array is Featured Berita:", Array.isArray(relatedBerita));
    return (
        <>
            <Head>
                <title>{seo.title}</title>
                {seo?.description && (
                    <meta name="description" content={seo.description} />
                )}
                {seo?.author && <meta name="author" content={seo.author} />}
                {seo?.robots && <meta name="robots" content={seo.robots} />}
                {seo?.canonical_url && (
                    <link rel="canonical" href={seo.canonical_url} />
                )}
                {seo?.image && <meta property="og:image" content={seo.image} />}
                {seo?.openGraphTitle && (
                    <meta property="og:title" content={seo.openGraphTitle} />
                )}
                {seo?.description && (
                    <meta property="og:description" content={seo.description} />
                )}
                {seo?.twitter_card && (
                    <meta name="twitter:card" content={seo.twitter_card} />
                )}
                {seo?.schema && (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(seo.schema),
                        }}
                    />
                )}
            </Head>

            <div className="bg-gray-100 text-gray-800">
                <Navbar />

                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
                    {/* Breadcrumb */}
                    <nav className="text-sm text-gray-500 mb-8">
                        <a href="/" className="text-blue-600 hover:underline">
                            Dishub Update
                        </a>{" "}
                        &gt;
                        <a
                            href="/berita"
                            className="text-blue-600 hover:underline mx-1"
                        >
                            Berita
                        </a>{" "}
                        &gt;
                        <span className="font-medium text-gray-700">
                            {berita.title}
                        </span>
                    </nav>

                    {/* Thumbnail + Sidebar */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {/* Thumbnail */}
                        <div className="lg:col-span-2 flex justify-center">
                            <img
                                src={`/storage/${berita.thumbnail}`}
                                alt={berita.thumbnail_alt}
                                className="mx-auto max-w-full max-w-3xl h-auto max-h-[500px] object-cover rounded-2xl shadow-md"
                            />
                        </div>

                        {/* Sidebar Recent Posts */}
                        <aside className="space-y-6">
                            <h3 className="text-xl font-bold border-b pb-2 mb-4 text-gray-800">
                                Berita Terbaru
                            </h3>
                            <div className="space-y-4">
                                {Array.isArray(recentBerita) &&
                                    recentBerita.slice(0, 4).map((item) => (
                                        <a
                                            key={item.id}
                                            href={`/berita/${item.slug}`}
                                        >
                                            <div className="bg-white mt-4 rounded-lg shadow p-4 hover:shadow-md transition">
                                                <div className="flex gap-4">
                                                    <img
                                                        src={`/storage/${item.thumbnails}`}
                                                        alt={item.thumbnail_alt}
                                                        className="w-16 h-16 object-cover rounded-md"
                                                    />
                                                    <div>
                                                        <h4 className="text-sm font-semibold text-gray-800 line-clamp-2">
                                                            {item.title}
                                                        </h4>
                                                        <p className="text-xs text-gray-400 mt-1">
                                                            {item.published_at?.substring(
                                                                0,
                                                                10
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                    ))}
                            </div>
                        </aside>
                    </div>

                    {/* Judul + Konten Artikel */}
                    <div className="mt-12">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-blue-600 leading-snug mb-6">
                            {berita.title}
                        </h1>

                        <article className="prose prose-lg max-w-none mx-auto">
                            {/* Contoh penggunaan content yang baru, tolong diperbagus */}
                            {content.map((block, index) => {
                                switch (block.type) {
                                    case "paragraph":
                                        return (
                                            <div
                                                key={index}
                                                className="prose max-w-none"
                                                dangerouslySetInnerHTML={{
                                                    __html: DOMPurify.sanitize(
                                                        block.data.content || ""
                                                    ),
                                                }}
                                            />
                                        );

                                    case "image":
                                        return (
                                            <img
                                                key={index}
                                                src={`/storage/${block.data.media}`}
                                                alt={block.data.alt || ""}
                                                className="my-4 rounded w-full"
                                            />
                                        );
                                    default:
                                        return null;
                                }
                            })}
                            {/* <div
                            className={`
                text-justify
                [&_img]:block
                [&_img]:mx-auto
                [&_img]:rounded-lg
                [&_img]:my-8
                [&_img]:w-full
                [&_img]:max-w-sm
              `}
                            dangerouslySetInnerHTML={{
                                __html: berita.current_version?.content,
                            }}
                        /> */}
                        </article>

                        {/* Share Section */}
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
                </main>

                {/* Section: Berita Terkait */}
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
                            {Array.isArray(relatedBerita) &&
                                relatedBerita.map((item) => (
                                    <CardBerita
                                        key={item.id}
                                        title={item.title}
                                        image={`/storage/${item.thumbnail}`}
                                        date={item.published_at?.substring(
                                            0,
                                            10
                                        )}
                                        views={item.views}
                                        href={`/berita/${item.slug}`}
                                    />
                                ))}
                        </motion.div>
                    </div>
                </section>

                <section className="bg-gray-100 py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">
                            Berita Unggulan
                        </h2>
                        <motion.div
                            variants={textVariant(0.2)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.25 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {Array.isArray(featuredBerita) &&
                                featuredBerita.map((item) => (
                                    <CardBerita
                                        key={item.id}
                                        title={item.title}
                                        image={`/storage/${item.thumbnail}`}
                                        date={item.published_at?.substring(
                                            0,
                                            10
                                        )}
                                        views={item.views}
                                        href={`/berita/${item.slug}`}
                                    />
                                ))}
                        </motion.div>
                    </div>
                </section>

                <Footer />
                <TrackView slug={slug} />
            </div>
        </>
    );
};

export default Berita;
