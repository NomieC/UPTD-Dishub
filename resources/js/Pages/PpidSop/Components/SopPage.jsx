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
    <div className="relative bg-white flex flex-col items-center font-poppins overflow-x-hidden">
      <div className="w-full max-w-[1440px] relative pt-[88px] pb-20 px-4">

        {/* Foto & Judul */}
        <div className="relative w-full h-[380px] md:h-[480px] flex flex-col items-center justify-start z-10">
          <img
            src={pejabatKiri}
            alt="Pejabat Kiri"
            className="absolute top-0 left-2 w-[120px] md:w-[260px] object-contain z-10"
          />
          <img
            src={pejabatKanan}
            alt="Pejabat Kanan"
            className="absolute top-0 right-2 w-[120px] md:w-[260px] object-contain z-10"
          />
          <h1 className="text-[28px] md:text-[48px] font-bold text-center text-black mt-[140px] md:mt-[150px] leading-tight z-20 px-4">
            SOP PPID UPTD TANGSEL 2025
          </h1>
        </div>

        {/* Flowchart SOP */}
        <div className="mt-[-60px] md:mt-[-120px] w-full max-w-[1281px] mx-auto z-30 relative">
          <img
            src={sopDiagram}
            alt="Diagram SOP"
            className="w-full h-auto object-contain rounded-xl shadow"
          />
        </div>

        {/* Info SOP */}
        <div className="mt-12 md:mt-16 bg-blue-700 text-white w-full max-w-[1285px] rounded-[20px] md:rounded-[25px] shadow px-6 md:px-[61px] py-8 md:py-[40px] mx-auto">
          <h2 className="text-[20px] md:text-[24px] font-semibold mb-4">SOP PPID</h2>
          <p className="text-[16px] md:text-[24px] leading-relaxed text-justify">
            Standar Operasional Prosedur (SOP) PPID :<br />
            Pengelolaan Permohonan Informasi Menyediakan pelayanan informasi publik dengan sistem penyediaan layanan informasi secara cepat,
            mudah, dan wajar sesuai dengan petunjuk teknis standar layanan Informasi Publik, serta Pengelolaan Atas Keberatan Informasi.
          </p>
        </div>

        {/* File Cards */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-[1285px] mx-auto">
          {files.map((file) => (
            <FileCard key={file.year} year={file.year} link={file.link} />
          ))}
        </div>

        {/* GRADIENT BACKGROUND BOTTOM */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(100%-20rem)] -z-10 transform-gpu overflow-hidden blur-2xl sm:top-[calc(100%-36rem)]"
          animate={{
            x: [0, -80, 80, 0],
            y: [0, 60, -60, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 14,
            ease: "easeInOut",
          }}
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
            className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-purple-400 to-indigo-400 opacity-40 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
          />
        </motion.div>

      </div>
    </div>
  );
}
