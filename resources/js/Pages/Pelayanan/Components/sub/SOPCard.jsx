import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/motion";
import { useScrollDirection } from "@/Hooks/useScrollDirection";

const SOPCard = ({ title, content, image }) => {
    const scrollDir = useScrollDirection(); // "up" or "down"

    // Atur arah animasi sesuai scroll (atau acak jika ingin variasi)
    const direction = scrollDir === "down" ? "down" : "up";

    return (
        <motion.div
            variants={fadeIn(direction, "tween", 0.1, 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 relative bg-blue-900 text-yellow-500 rounded-lg overflow-hidden md:h-[300px] h-[400px] my-8 shadow-lg shadow-blue-900/50"
        >
            {/* Text Section */}
            <div className="p-8 flex flex-col gap-2  relative z-10 w-full">
                <div className=" h-full">
                    <h3 className="text-2xl font-bold">{title}</h3>
                    <p className="text-sm  mt-2 text-white">{content}</p>
                </div>
                <button className="inline md:hidden bg-white/60 backdrop-blur-lg text-black py-2 px-4 rounded-full w-fit flex items-center gap-2 hover:bg-white/80 transition duration-300 ease-in-out">
                    Selengkapnya &rarr;
                </button>
            </div>

            {/* Image Section */}
            <div className="absolute top-0 right-0 w-1/2 h-full">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-transparent opacity-100"></div>
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>
        </motion.div>
    );
};

export default SOPCard;
