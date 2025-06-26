import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/motion";
import axios from "axios";

const Video = () => {
    const [video, setVideo] = useState(null);
    // description: string
    // id: string
    // thumbnail:string (complete URL)
    // title: string
    // youtubeId: string

    useEffect(() => {
        const fetchHomeVideo = async () => {
            try {
                const response = await axios.get("/api/youtube-videos", {
                    params: { filter: "home" },
                });
                if (response.data.data && response.data.data.length > 0) {
                    setVideo(response.data.data[0]); // Only show one
                }
            } catch (error) {
                console.error("Failed to fetch home video:", error);
            }
        };

        fetchHomeVideo();
    }, []);

    if (!video) return null;

    return (
        <div className="p-6 bg-gray-100 h-full pb-24">
            <div className="mx-auto max-w-2xl  lg:max-w-7xl lg:px-8">
                <motion.div
                    variants={fadeIn("up", "tween", 0.2, 0.75)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex justify-between items-center mb-4"
                >
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <span className="text-yellow-500">&#9632;</span> Video
                        Profile UPTD
                    </h2>
                </motion.div>

                <motion.div
                    variants={fadeIn("up", "tween", 0.2, 0.75)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="relative mx-auto w-[300px] h-[240px] md:w-[540px] md:h-[360px] lg:w-[1080px] lg:h-[540px]"
                >
                    <iframe
                        src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&mute=1`}
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="absolute  w-full h-full rounded-lg shadow-lg"
                    ></iframe>
                </motion.div>
            </div>
        </div>
    );
};

export default Video;
