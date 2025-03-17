import React from "react";
const logoImage = "/images/Logo.png";


const Logo = () => {
  return (
    <div className="logo-container">
      <img src={logoImage} alt="Logo" className="w-16 h-16" />
    </div>
  );
};

export default Logo;
