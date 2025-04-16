import React from "react";
import Navbar from "@/Components/Navbar/Navbar";
import SOPPelayanan from "./Components/SOPPelayanan";

const index = () => {
    return (
        <div className="bg-gray-100 overflow-hidden">
            <Navbar />
            <SOPPelayanan />
        </div>
    );
};

export default index;
