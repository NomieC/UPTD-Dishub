import React from "react";
import CardVideo from "./sub/CardVideo";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "@/motion";

const CardVideoSection = ({ videos }) => {
    if (videos.length === 0) return null;

    // console.log("CardVideoSection Videos:", videos);
    const mainVideo = videos.find((video) => video.news_priority === 1);
    const sideVideos = videos.filter((video) => video.news_priority === 2);

    // console.log("Main Video:", mainVideo);
    // console.log("Side Videos:", sideVideos);
    return (
        <div className="w-full px-4 md:px-12 my-12 px-32 mx-auto">
            <h2 className="text-xl font-bold mb-4">📺 Latest Videos</h2>
            <div className="flex flex-col md:flex-row gap-4">
                {/* Main Video */}
                <motion.div
                    variants={textVariant(0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="flex-1 rounded-xl overflow-hidden shadow-lg"
                >
                    <iframe
                        src={`https://www.youtube.com/embed/${mainVideo.youtubeId}`}
                        title={mainVideo.title}
                        className="w-full h-64 sm:h-80 md:h-full"
                        allowFullScreen
                    ></iframe>
                    <div className="p-4 bg-white">
                        <h3 className="font-semibold text-lg mb-2">
                            {mainVideo.title}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-3">
                            {mainVideo.description}
                        </p>
                    </div>
                </motion.div>

                {/* Side Videos */}
                <div className="w-full md:w-96 flex flex-col gap-3">
                    {sideVideos.map((video) => (
                        <CardVideo
                            key={video.id}
                            thumbnail={video.thumbnail}
                            title={video.title}
                            description={video.description}
                            onClick={() =>
                                window.open(
                                    `https://www.youtube.com/watch?v=${video.video_id}`,
                                    "_blank"
                                )
                            }
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CardVideoSection;
