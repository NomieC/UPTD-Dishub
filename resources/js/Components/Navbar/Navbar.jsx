import React, { useState, useEffect } from "react";
import Logo from "./Logo";

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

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
        <nav
            className={`fixed top-3 left-1/2 transform -translate-x-1/2 z-50 px-3 sm:px-4 transition-all duration-1000
            ${
                isScrolled
                    ? "rounded-full  bg-white/50 shadow-lg backdrop-blur-md w-[1000px]"
                    : "w-full bg-white/30 backdrop-blur-lg shadow-md"
            }
        `}
        >
            <div className=" mx-auto flex items-center justify-between h-[72px] sm:h-[80px] md:h-[90px] w-full">
                <div className="logo z-50">
                    <Logo />
                </div>

                {/* Hamburger Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="lg:hidden z-50 text-gray-800 focus:outline-none"
                >
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d={
                                isMobileMenuOpen
                                    ? "M6 18L18 6M6 6l12 12"
                                    : "M4 6h16M4 12h16M4 18h16"
                            }
                        />
                    </svg>
                </button>

                {/* Desktop Menu */}
                <ul className="hidden lg:flex space-x-6 mx-auto font-semibold lg:text-lg">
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
                                            index > 3
                                                ? "none"
                                                : "translateX(-50%)",
                                    }}
                                >
                                    <div className="grid grid-cols-4 gap-2">
                                        {item.megaMenu.map(
                                            (submenu, subIndex) => (
                                                <a
                                                    key={subIndex}
                                                    href={submenu.link}
                                                    className="flex flex-col items-center text-center bg-gray-100/95 backdrop-blur-lg p-2 rounded-md hover:scale-105 hover:shadow-lg transition-all"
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
                                                            {
                                                                submenu.description
                                                            }
                                                        </p>
                                                    </div>
                                                </a>
                                            )
                                        )}
                                    </div>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
                <Logo />
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden mt-2 px-4 sm:px-6 md:px-8">
                    <ul className="flex flex-col gap-2 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-xl text-sm font-medium">
                        {menuItems.map((item, index) => (
                            <li key={index}>
                                {!item.megaMenu ? (
                                    <a
                                        href={item.link}
                                        className="text-gray-800 block"
                                    >
                                        {item.name}
                                    </a>
                                ) : (
                                    <details className="group">
                                        <summary className="text-gray-800 cursor-pointer list-none flex justify-between items-center">
                                            {item.name}
                                            <span className="text-xs">▼</span>
                                        </summary>
                                        <div className="pl-4 mt-1 flex flex-col gap-1">
                                            {item.megaMenu.map(
                                                (submenu, subIndex) => (
                                                    <a
                                                        key={subIndex}
                                                        href={submenu.link}
                                                        className="text-gray-600 text-sm"
                                                    >
                                                        {submenu.title}
                                                    </a>
                                                )
                                            )}
                                        </div>
                                    </details>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
