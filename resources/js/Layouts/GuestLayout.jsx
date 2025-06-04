import ApplicationLogo from "@/Components/ApplicationLogo";
import Navbar from "@/Components/Navbar/Navbar";
import Footer from "@/Components/Footer/CallFooter";
import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {
    return (
        <div className="">
            <Navbar />
            <main>{children}</main>
            <Footer />
        </div>
    );
}
