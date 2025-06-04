import React from "react";
import SectionRouter from "@/Components/CMS/SectionRouter";
import GuestLayout from "@/Layouts/GuestLayout";

const Main_CMS = () => {
    const sections = [
        {
            type: "header",
            variant: "a",
            content: [
                {
                    image: "/images/debug.jpg",
                    subtitle: "Unit Pelaksana Teknis Daerah",
                    title: "Dinas Perhubungan Kota Tangerang Selatan",
                    description:
                        "Selamat datang di Dinas Perhubungan Kota Tangerang Selatan...",
                    buttonText: "Bookir",
                    buttonUrl: "#plan",
                },
                {
                    image: "/images/bg.png",
                    subtitle: "Unit Pelaksana Teknis Daerah",
                    title: "Dinas Perhubungan Kota Tangerang Selatan",
                    description:
                        "Selamat datang di Dinas Perhubungan Kota Tangerang Selatan...",
                    buttonText: "Bookir",
                    buttonUrl: "#plan",
                },
            ],
        },
        {
            type: "header",
            variant: "b",
            content: [
                {
                    image: "/images/debug.jpg",
                    subtitle: "Unit Pelaksana Teknis Daerah",
                    title: "Dinas Perhubungan Kota Tangerang Selatan",
                    description:
                        "Selamat datang di Dinas Perhubungan Kota Tangerang Selatan...",
                    buttonText: "Bookir",
                    buttonUrl: "#plan",
                },
                {
                    image: "/images/bg.png",
                    subtitle: "Unit Pelaksana Teknis Daerah",
                    title: "Dinas Perhubungan Kota Tangerang Selatan",
                    description:
                        "Selamat datang di Dinas Perhubungan Kota Tangerang Selatan...",
                    buttonText: "Bookir",
                    buttonUrl: "#plan",
                },
            ],
        },
        {
            type: "feature",
            variant: "a",
            content: [
                {
                    title: "Discover the World",
                    description:
                        "Join us on a journey to explore the most breathtaking destinations...",
                    image: "/images/debug.jpg",
                },
            ],
        },
        {
            type: "content",
            variant: "a",
            content: {
                heading: "Solusi Transportasi Masa Kini",
                subheading: "Dinas Perhubungan Kota Tangsel",
                features: [
                    {
                        title: "Pelayanan Digital",
                        description:
                            "Kami menyediakan sistem layanan berbasis aplikasi untuk kemudahan masyarakat dalam mengakses informasi transportasi.",
                        image: "/images/debug.jpg",
                    },
                    {
                        title: "Sarana Parkir Modern",
                        description:
                            "Fasilitas parkir cerdas dengan sistem pembayaran nontunai dan pemantauan real-time.",
                        image: "/images/debug.jpg",
                    },
                    {
                        title: "Pengawasan Lalu Lintas",
                        description:
                            "Penggunaan kamera dan teknologi pemantauan untuk menjaga ketertiban lalu lintas kota.",
                        image: "/images/debug.jpg",
                    },
                    {
                        title: "Transportasi Ramah Lingkungan",
                        description:
                            "Mendukung penggunaan kendaraan listrik dan jalur sepeda demi kota yang lebih hijau.",
                        image: "/images/debug.jpg",
                    },
                    {
                        title: "Transportasi Ramah Lingkungan",
                        description:
                            "Mendukung penggunaan kendaraan listrik dan jalur sepeda demi kota yang lebih hijau.",
                        image: "/images/debug.jpg",
                    },
                    {
                        title: "Transportasi Ramah Lingkungan",
                        description:
                            "Mendukung penggunaan kendaraan listrik dan jalur sepeda demi kota yang lebih hijau.",
                        image: "/images/debug.jpg",
                    },
                ],
            },
        },
    ];

    return (
        <GuestLayout>
            <>
                {sections.map((section, i) => (
                    <SectionRouter
                        key={i}
                        type={section.type}
                        variant={section.variant}
                        content={section.content}
                    />
                ))}
            </>
        </GuestLayout>
    );
};

export default Main_CMS;
