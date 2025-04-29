import React, { useEffect, useState } from "react";

const StickyBottomBar = () => {
    const [isSticky, setIsSticky] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            const footer = document.getElementById("footer"); // Beri ID pada footer
            const footerTop = footer.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            // Jika footer terlihat di layar, lepas sticky
            if (footerTop <= windowHeight) {
                setIsSticky(false);
            } else {
                setIsSticky(true);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div
            className={`${
                isSticky ? "fixed bottom-0" : "relative"
            } w-full bg-blue-100/40 backdrop-blur-md py-3 text-center text-sm font-medium text-black z-50 transition-all duration-300`}
        >
            © 2025 Dinas Perhubungan Kota Tangerang Selatan
        </div>
    );
};

export default StickyBottomBar;
