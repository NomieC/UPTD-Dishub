import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/motion";

const CardBooking = ({ title, content, gradient }) => {
    return (
        <motion.div
            variants={fadeIn(0.2, "spring", 0.5, 0.75)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className={`bg-gradient-to-r ${gradient} rounded-lg p-6 shadow-lg text-white`}
        >
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <p className="text-gray-200">{content}</p>
        </motion.div>
    );
};

export default CardBooking;
