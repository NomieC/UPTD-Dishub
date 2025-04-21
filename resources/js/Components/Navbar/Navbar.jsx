import React from "react";
import Logo from "./Logo"; // Import Logo.jsx

const Navbar = () => {
    const menuItems = [
        {
            name: "Beranda",
            link: "/",
        },
        {
            name: "Pelayanan",
            link: "#",
            megaMenu: [
                {
                    title: "SOP Pelayanan",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "/sop",
                },
                {
                    title: "Bookir",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Layanan 3",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Layanan 4",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
            ],
        },
        {
            name: "Berita",
            link: "#",
            megaMenu: [
                {
                    title: "Berita Terbaru",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "/berita",
                },
                {
                    title: "Arsip Berita",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Trending Berita",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Highlight Berita",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
            ],
        },
        {
            name: "Kelembagaan",
            link: "#",
            megaMenu: [
                {
                    title: "Struktur Organisasi",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Tugas & Fungsi",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Program Kerja",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Regulasi",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
            ],
        },
        {
            name: "PPID",
            link: "#",
            megaMenu: [
                {
                    title: "Produk Hukum",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Dokumentasi",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Profil PPID",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Berita PPID",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
            ],
        },
        {
            name: "Profil",
            link: "#",
            megaMenu: [
                {
                    title: "Tentang Kami",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "/tentangkami",
                },
                {
                    title: "Visi Misi",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Tim Kami",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
                {
                    title: "Karier",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "#",
                },
            ],
        },
    ];

    return (
        <nav className="navbar-container fixed top-6 left-1/2 transform -translate-x-1/2 px-6 py-4 bg-white/35 backdrop-blur-lg shadow-lg rounded-full flex items-center justify-between max-w-6xl w-full h-[90px] z-50">
            <div className="logo">
                <Logo />
            </div>
            <ul className="flex space-x-6 mx-auto font-semibold lg:text-lg">
                {menuItems.map((item, index) => (
                    <li key={index} className="relative group">
                        <a
                            href={item.link}
                            className="text-gray-700 hover:text-blue-500"
                        >
                            {item.name}
                        </a>
                        {item.megaMenu && (
                            <div
                                className="absolute top-full bg-white/35 backdrop-blur-lg shadow-lg p-4 rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 w-[600px] max-w-[90vw]"
                                style={{
                                    left: index > 3 ? "auto" : "50%",
                                    right: index > 3 ? "0" : "auto",
                                    transform:
                                        index > 3 ? "none" : "translateX(-50%)",
                                }}
                            >
                                <div className="grid grid-cols-4 gap-2">
                                    {item.megaMenu.map((submenu, subIndex) => (
                                        <a
                                            key={subIndex}
                                            href={submenu.link}
                                            className="flex flex-col  items-center text-center bg-gray-100/95 backdrop-blur-lg p-2 rounded-md hover:scale-105 hover:shadow-lg transition-all"
                                        >
                                            <img
                                                src={submenu.image}
                                                alt={submenu.title}
                                                className="w-full h-[80px] object-cover rounded-md"
                                            />
                                            <div className="mt-1">
                                                <h3 className="text-sm font-semibold text-gray-700">
                                                    {submenu.title}
                                                </h3>
                                                <p className="text-xs text-gray-500">
                                                    {submenu.description}
                                                </p>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Navbar;
