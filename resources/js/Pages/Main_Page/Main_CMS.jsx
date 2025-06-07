import React, { useEffect, useState } from "react";
import SectionRouter from "@/Components/CMS/SectionRouter";
import GuestLayout from "@/Layouts/GuestLayout";
import { router } from "@inertiajs/react";

const Main_CMS = ({ slug }) => {
    const [sections, setSections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        fetch(`/api/pages/${slug}`)
            .then((res) => {
                if (res.status === 404) {
                    setNotFound(true);
                    return null;
                }
                return res.json();
            })
            .then((data) => {
                if (data) setSections(data.sections);
            })
            .finally(() => setLoading(false));
    }, [slug]);

    if (loading) return <div className="text-center p-8">Loading...</div>;
    if (notFound) return <div className="text-center p-8">404 - Halaman tidak ditemukan</div>;

    return (
        <GuestLayout>
            
            {sections.map((section, index) => (
                <SectionRouter
                    key={index}
                    type={section.type}
                    variant={section.variant}
                    content={section.content}
                />
            ))}
        </GuestLayout>
    );
};

export default Main_CMS;