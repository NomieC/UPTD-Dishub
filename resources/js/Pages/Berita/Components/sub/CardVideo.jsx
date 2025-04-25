import React from "react";
import { slideIn, fadeIn, textVariant } from "@/motion";
import { motion } from "framer-motion";

const CardVideo = ({ thumbnail, title, description, onClick }) => {
    return (
        <motion.div
            variants={textVariant(0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            onClick={onClick}
            className="flex cursor-pointer gap-4 bg-white rounded-xl overflow-hidden shadow hover:shadow-md transition p-2"
        >
            <img
                src={thumbnail}
                alt={title}
                className="w-36 h-48 object-cover flex-shrink-0 rounded-md"
            />
            <div className="flex flex-col justify-center pr-2">
                <h3 className="text-base font-semibold mb-1 line-clamp-2">
                    {title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2">
                    {description}
                </p>
            </div>
        </motion.div>
    );
};

export default CardVideo;
