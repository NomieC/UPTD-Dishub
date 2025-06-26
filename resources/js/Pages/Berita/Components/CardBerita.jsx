import React from "react";
import { motion } from "framer-motion";
import { Link } from "@inertiajs/react";

const formatViews = (num) => {
    if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + "M";
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "jt";
    if (num >= 1_000) return (num / 1_000).toFixed(1) + "rb";
    return num.toString();
};

const CardBerita = ({ image, title, date, href, views }) => {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="max-w-sm w-full"
        >
            <Link
                href={href}
                className="block bg-white/70 backdrop-blur-lg rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300"
            >
                <img
                    src={image}
                    alt={title}
                    className="w-full h-48 object-cover"
                />
                <div className="p-4 flex flex-col h-40">
                    <h2 className="text-base font-bold mb-1 line-clamp-2 text-gray-800">
                        {title}
                    </h2>
                    {/* <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {excerpt}
                    </p> */}
                    <div className="flex justify-between items-center mt-auto text-xs text-gray-500">
                        <span>{date}</span>
                        <span>{formatViews(views)} views</span>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default CardBerita;
