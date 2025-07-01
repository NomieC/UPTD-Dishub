import React from "react";
import GuestLayout from "@/Layouts/GuestLayout";
import SOPPelayanan from "./Components/SOPPelayanan";

const index = () => {
    return (
        <GuestLayout>
            <Head title="Standard Operating Procedures" />
            <div className="bg-gray-100 overflow-hidden">
                <SOPPelayanan />
            </div>
        </GuestLayout>
    );
};

export default index;
