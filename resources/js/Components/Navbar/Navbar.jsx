import React, { useState, useEffect } from "react";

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
            name: "Berita",
            link: "/berita",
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
                    link: "/bookir",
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
                    title: "Sejarah",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "/sejarah",
                },
            ],
        },
        {
            name: "PPID",
            link: "#",
            megaMenu: [
                {
                    title: "SOP PPID",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "/ppid",
                },
                {
                    title: "Dokumentasi",
                    description: "Lihat lebih lanjut",
                    image: "/images/debug.jpg",
                    link: "/dokumentasi",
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
                    link: "/",
                },
            ],
        },
        {
            name: "Profil",
            link: "/tentangkami",
        },
    ];

    return (
        <nav
            className={`fixed z-50 px-3 sm:px-4 transition-all duration-1000 w-full
            ${
                isScrolled
                    ? "bg-white/50 md:shadow-lg backdrop-blur-md sm:rounded-full sm:left-1/2 sm:-translate-x-1/2 sm:w-[1000px] sm:mt-5"
                    : "bg-white/30 md:backdrop-blur-lg shadow-md sm:left-1/2 sm:-translate-x-1/2 sm:w-full"
            }
          `}
        >
            <div className=" mx-auto flex items-center justify-between h-[72px] sm:h-[80px] md:h-[90px] w-full">
                <div className="logo-container hidden sm:block">
                    <img
                        href="/"
                        src="/images/logo.png"
                        alt="Logo"
                        className="w-16 h-15"
                    />
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex space-x-6 mx-auto font-semibold lg:text-lg">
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
                <div className="logo-container hidden sm:block">
                    <img
                        href="/"
                        src="/images/logo2.png"
                        alt="Logo"
                        className="w-16 h-15"
                    />
                </div>
                {/* Hamburger Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden z-50 text-gray-800 focus:outline-none"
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
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden mt-2 px-4 sm:px-6 md:px-8">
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
