import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/motion";

const CardBooking = ({ title, content, gradient }) => {
    const getGlowColor = () => {
        // Mapping warna glow sesuai gradasi awal (bisa kamu sesuaikan lagi)
        if (gradient.includes("blue")) return "rgba(59, 130, 246, 0.2)"; // blue-500
        if (gradient.includes("purple")) return "rgba(168, 85, 247, 0.2)"; // purple-500
        if (gradient.includes("teal")) return "rgba(20, 184, 166, 0.2)"; // teal-500
        if (gradient.includes("lime")) return "rgba(132, 204, 22, 0.2)"; // lime-500
        if (gradient.includes("amber")) return "rgba(251, 191, 36, 0.2)"; // amber-500
        if (gradient.includes("yellow")) return "rgba(234, 179, 8, 0.2)"; // yellow-500
        if (gradient.includes("green")) return "rgba(34, 197, 94, 0.2)"; // green-500
        return "rgba(255, 255, 255, 0.2)"; // default glow
    };

    const glowColor = getGlowColor();

    return (
        <motion.div
        variants={fadeIn(0.2, "spring", 0.5, 0.75)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
            className={`
                p-6 rounded-2xl text-white 
                bg-gradient-to-br ${gradient} 
                border border-white/20 
                backdrop-blur-md 
                transition duration-300 ease-in-out 
                relative overflow-hidden
            `}
            style={{
                boxShadow: `0 0 25px 5px ${glowColor}, 0 0 60px 10px ${glowColor}`,
            }}
        >
            <h3 className="text-2xl font-bold mb-2">Langkah {title}</h3>
            <div className="text-sm leading-relaxed">{content}</div>
            </motion.div>
    );
};

export default CardBooking;
