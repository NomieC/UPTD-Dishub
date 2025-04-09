import React from "react";
import Logo from "./Logo"; // Import Logo.jsx

const Navbar = () => {
    const menuItems = [
        {
            name: "Beranda",
            link: "#",
            megaMenu: [
                {
                    title: "Tentang Beranda",
                    description: "Lihat lebih lanjut",
                    image: "image1.png",
                    link: "#",
                },
                {
                    title: "Fitur Beranda",
                    description: "Lihat lebih lanjut",
                    image: "image12.png",
                    link: "#",
                },
                {
                    title: "Update Terbaru",
                    description: "Lihat lebih lanjut",
                    image: "image13.png",
                    link: "#",
                },
                {
                    title: "Layanan Beranda",
                    description: "Lihat lebih lanjut",
                    image: "image14.png",
                    link: "#",
                },
            ],
        },
        {
            name: "Pelayanan",
            link: "#",
            megaMenu: [
                {
                    title: "Layanan 1",
                    description: "Lihat lebih lanjut",
                    image: "image2.png",
                    link: "#",
                },
                {
                    title: "Layanan 2",
                    description: "Lihat lebih lanjut",
                    image: "image3.png",
                    link: "#",
                },
                {
                    title: "Layanan 3",
                    description: "Lihat lebih lanjut",
                    image: "image15.png",
                    link: "#",
                },
                {
                    title: "Layanan 4",
                    description: "Lihat lebih lanjut",
                    image: "image16.png",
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
                    image: "image4.png",
                    link: "#",
                },
                {
                    title: "Arsip Berita",
                    description: "Lihat lebih lanjut",
                    image: "image5.png",
                    link: "#",
                },
                {
                    title: "Trending Berita",
                    description: "Lihat lebih lanjut",
                    image: "image17.png",
                    link: "#",
                },
                {
                    title: "Highlight Berita",
                    description: "Lihat lebih lanjut",
                    image: "image18.png",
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
                    image: "image19.png",
                    link: "#",
                },
                {
                    title: "Tugas & Fungsi",
                    description: "Lihat lebih lanjut",
                    image: "image20.png",
                    link: "#",
                },
                {
                    title: "Program Kerja",
                    description: "Lihat lebih lanjut",
                    image: "image21.png",
                    link: "#",
                },
                {
                    title: "Regulasi",
                    description: "Lihat lebih lanjut",
                    image: "image22.png",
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
                    image: "image6.png",
                    link: "#",
                },
                {
                    title: "Dokumentasi",
                    description: "Lihat lebih lanjut",
                    image: "image7.png",
                    link: "#",
                },
                {
                    title: "Profil PPID",
                    description: "Lihat lebih lanjut",
                    image: "image8.png",
                    link: "#",
                },
                {
                    title: "Berita PPID",
                    description: "Lihat lebih lanjut",
                    image: "image9.png",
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
                    image: "image10.png",
                    link: "#",
                },
                {
                    title: "Visi Misi",
                    description: "Lihat lebih lanjut",
                    image: "image11.png",
                    link: "#",
                },
                {
                    title: "Tim Kami",
                    description: "Lihat lebih lanjut",
                    image: "image23.png",
                    link: "#",
                },
                {
                    title: "Karier",
                    description: "Lihat lebih lanjut",
                    image: "image24.png",
                    link: "#",
                },
            ],
        },
    ];

    return (
        <nav className="navbar-container fixed top-4 left-1/2 transform -translate-x-1/2 px-6 py-4 bg-white shadow-lg rounded-full flex items-center justify-between max-w-6xl w-full z-50">
            <div className="logo">
                <Logo />
            </div>
            <ul className="flex space-x-6">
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
                                className="absolute top-full bg-white shadow-lg p-4 rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 w-[600px] max-w-[90vw]"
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
                                            className="flex flex-col items-center text-center bg-gray-100 p-2 rounded-md hover:scale-105 hover:shadow-lg transition-all"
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
