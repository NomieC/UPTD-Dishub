import React from "react";

export default function FileCard({ year, link }) {
    const thumbnail = "/images/thumbnail_sop.png"; // Simpan gambar sesuai di public/images

    return (
        <div className="bg-white rounded-lg shadow p-4 text-center border border-gray-200">
            <img
                src={thumbnail}
                alt={`SOP ${year}`}
                className="w-full h-40 object-contain mb-4"
            />
            <h3 className="text-base font-bold mb-2">SOP PPID UPTD TANGSEL {year}</h3>
            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline text-sm"
            >
                Download Here
            </a>
        </div>
    );
}
