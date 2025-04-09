import React from "react";

const CardBooking = ({ title, content, gradient }) => {
    return (
        <div
            className={`bg-gradient-to-r ${gradient} rounded-lg p-6 shadow-lg text-white`}
        >
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <p className="text-gray-200">{content}</p>
        </div>
    );
};

export default CardBooking;
