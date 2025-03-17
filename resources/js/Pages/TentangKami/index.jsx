import React from "react";
import Navbar from "@/Components/Navbar/Navbar";
import TentangKami from "./TentangKami";

// Use a relative path since images should be in the public folder
const baganSegedeGedeAnjing1 = "/images/bagan-segede-gede-anjing-1.png";

const TentangKamiFixed = () => {
  return (
    <div className="bg-white flex flex-col items-center w-full">
      <Navbar className="fixed top-0 left-0 w-full z-50 shadow-md" />

      {/* Commitment Section */}
      <div className="w-full max-w-6xl mt-32 text-center">
        <h2 className="bg-blue-100 text-2xl font-semibold text-black py-3 rounded-lg shadow-md">
          Komitmen Pelayanan
        </h2>
        <p className="mt-4 text-gray-600 px-6">
          Dinas Perhubungan Tangerang Selatan berupaya memberikan pelayanan terbaik kepada masyarakat dengan mengutamakan transparansi, akuntabilitas, dan responsibilitas...
        </p>
      </div>

      {/* Organization Structure Section */}
      <div className="w-full max-w-6xl mt-16 text-center">
        <h2 className="bg-blue-100 text-2xl font-semibold text-black py-3 rounded-lg shadow-md">
          Struktur Organisasi
        </h2>
        <div className="flex justify-center mt-4">
          <img
            className="w-full max-w-5xl object-cover shadow-md rounded-lg"
            alt="Bagan Organisasi"
            src={baganSegedeGedeAnjing1}
          />
        </div>
      </div>

      {/* Placeholder Section */}
      <div className="w-full max-w-6xl mt-12 bg-gray-300 text-gray-500 py-16 flex items-center justify-center rounded-lg shadow-md">
        Placeholder Teks Atas
      </div>

      {/* Footer Section */}
      <footer className="w-full bg-blue-900 text-white mt-16 py-6 text-center">
        <div className="max-w-6xl mx-auto">
          <h3 className="font-semibold text-lg">Kelembagaan</h3>
          <div className="h-1 w-12 bg-yellow-400 mx-auto my-2"></div>
          <ul className="text-sm space-y-2">
            <li className="underline cursor-pointer">Sekretariat</li>
            <li className="underline cursor-pointer">Bidang - Bidang</li>
            <li className="underline cursor-pointer">Unit Pelayanan Teknis</li>
          </ul>
          <p className="text-sm mt-4">@2024 Dishub Tangsel | All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
};

export default TentangKamiFixed;