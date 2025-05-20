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
          className="absolute top-20 left-1 -z-1 lg:left-20 lg:top-[180px] w-[120px] md:w-[260px] object-contain"
        />
        <img
          src={pejabatKanan}
          alt="Pejabat Kanan"
          className="absolute top-20 right-1 -z-1 lg:right-20 lg:top-[180px] w-[120px] md:w-[280px] object-contain"
        />
        <h1 className="text-[32px] md:text-[48px] -z-10 lg:text-[100px] font-cormorant tracking-[0.1em] text-gray-400 leading-none text-center">
          SOP PPID UPTD 
          <br/>TANGERANG SELATAN
        </h1>
      </div>

      {/* SOP Diagram */}
      <div className="-mt-[180px] z-10 md:mt-[-60px] lg:mt-[-30px] w-full max-w-[1280px]">
        <img
          src={sopDiagram}
          alt="Diagram SOP"
          className="w-full rounded-xl shadow"
        />
      </div>

      {/* Info SOP */}
      <div className="mx-auto w-full max-w-6xl mt-24 px-6 py-6 rounded-3xl bg-gradient-to-br backdrop-blur-lg from-blue-50/90 to-purple-200/60 shadow-2xl border border-blue-200">
        <h2 className="text-[32px] text-center md:text-[48px] font-cormorant text-gray-400 font-semibold mb-4">SOP PPID</h2>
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