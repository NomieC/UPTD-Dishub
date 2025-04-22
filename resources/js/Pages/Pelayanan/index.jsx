import React from "react";
import Navbar from "@/Components/Navbar/Navbar";
import SOPPelayanan from "./Components/SOPPelayanan";
import Footer from "@/Components/Footer/CallFooter";

const index = () => {
    return (
        <div className="bg-gray-100 overflow-hidden">
            <Navbar />
            <SOPPelayanan />
        </div>
    );
};

export default index;
