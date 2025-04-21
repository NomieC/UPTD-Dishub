import React from "react";
import { slideIn, fadeIn, textVariant } from "@/motion";
import { motion } from "framer-motion";

const formatViews = (num) => {
    if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + "M";
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "jt";
    if (num >= 1_000) return (num / 1_000).toFixed(1) + "rb";
    return num.toString();
};

const CardBerita = ({ image, title, excerpt, date, onClick, views }) => {
    return (
        <motion.div
            variants={fadeIn("up", "spring", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            onClick={onClick}
            className="bg-white/70 backdrop-blur-2lg rounded-2xl flex-grow shadow-md hover:shadow-xl transition duration-300 overflow-hidden cursor-pointer max-w-sm"
        >
            <img src={image} alt={title} className="w-full h-48 object-cover" />
            <div className="p-4">
                <h2 className="text-base font-semibold mb-2 line-clamp-2 text-gray-800">
                    {title}
                </h2>
                <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                    {excerpt}
                </p>

                <div className="flex items-center justify-between mt-auto pt-2">
                    <div className="flex items-center gap-2">
                        <div>
                            <p className="text-xs text-gray-400">{date}</p>
                        </div>
                    </div>

                    <div className="text-gray-400 hover:text-gray-600">
                        {formatViews(views)} dilihat
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default CardBerita;
