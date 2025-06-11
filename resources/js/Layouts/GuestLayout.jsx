import ApplicationLogo from "@/Components/ApplicationLogo";
import Navbar from "@/Components/Navbar/Navbar";
import Whatsapp from "@/Components/Whatsapp";
import Footer from "@/Components/Footer/CallFooter";
import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {
    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar />
            <Whatsapp />
            <main>{children}</main>
            <Footer />
        </div>
    );
}
