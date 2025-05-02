import React from "react";
import { motion } from "framer-motion";
import FileCard from "./FileCard";

const pejabatKiri = "/images/walid.png";
const pejabatKanan = "/images/wakilwalid.png";
const sopDiagram = "/images/SOP.png";

export default function SopPage() {
  const files = [
    { year: 2025, link: "/sop/2025.pdf" },
    { year: 2026, link: "/sop/2026.pdf" },
    { year: 2027, link: "/sop/2027.pdf" },
    { year: 2028, link: "/sop/2028.pdf" },
    { year: 2029, link: "/sop/2029.pdf" },
    { year: 2030, link: "/sop/2030.pdf" },
  ];

  return (
    <div className="relative flex flex-col items-center font-poppins px-4 pt-32 pb-20">

      {/* Judul & Foto */}
      <div className="relative w-full max-w-[1440px] flex flex-col items-center h-[380px] md:h-[480px]">
        <img
          src={pejabatKiri}
          alt="Pejabat Kiri"
          className="absolute top-0 left-2 w-[120px] md:w-[260px] object-contain"
        />
        <img
          src={pejabatKanan}
          alt="Pejabat Kanan"
          className="absolute top-0 right-2 w-[120px] md:w-[260px] object-contain"
        />
        <h1 className="text-[28px] md:text-[48px] font-bold text-center text-black mt-[140px] md:mt-[150px]">
          SOP PPID UPTD TANGSEL 2025
        </h1>
      </div>

      {/* SOP Diagram */}
      <div className="mt-[-60px] md:mt-[-120px] w-full max-w-[1280px]">
        <img
          src={sopDiagram}
          alt="Diagram SOP"
          className="w-full rounded-xl shadow"
        />
      </div>

      {/* Info SOP */}
      <div className="mt-12 md:mt-16 w-full max-w-[1280px] bg-blue-700 text-white rounded-2xl shadow px-6 md:px-12 py-8 md:py-10">
        <h2 className="text-[20px] md:text-[24px] font-semibold mb-4">SOP PPID</h2>
        <p className="text-[16px] md:text-[20px] leading-relaxed text-justify">
          Standar Operasional Prosedur (SOP) PPID: Pengelolaan permohonan informasi menyediakan pelayanan informasi publik dengan sistem penyediaan layanan secara cepat, mudah, dan wajar sesuai dengan standar layanan informasi publik, serta pengelolaan atas keberatan informasi.
        </p>
      </div>

      {/* File Card */}
      <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-[1280px]">
        {files.map((file) => (
          <FileCard key={file.year} year={file.year} link={file.link} />
        ))}
      </div>
      
    </div>
  );
}