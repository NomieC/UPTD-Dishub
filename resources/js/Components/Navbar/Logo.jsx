import React from "react";
const logoImage = "/images/Logo.png";

const Logo = () => {
    return (
        <div className="logo-container">
            <img href="/" src={logoImage} alt="Logo" className="w-16 h-15" />
        </div>
    );
};

export default Logo;
