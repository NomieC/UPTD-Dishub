import React from "react";
import Header from "./Components/Header";
import Discover from "./Components/Discover";
import Video from "./Components/Video";
import VisiMisi from "./Components/VisiMisi";
import Review from "./Components/Review";
import Status from "./Components/Status";
import Navbar from "@/Components/Navbar/Navbar";
import Footer from "@/Components/Footer/CallFooter";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head } from "@inertiajs/react";

const index = () => {
    return (
        <GuestLayout>
            <Head title="Beranda" />
            <div className="bg-gray-100 overflow-hidden">
                <Header />
                {/* <Status /> */}
                <VisiMisi />
                <Video />
                <Discover />
                <Review />
            </div>
        </GuestLayout>
    );
};

export default index;
