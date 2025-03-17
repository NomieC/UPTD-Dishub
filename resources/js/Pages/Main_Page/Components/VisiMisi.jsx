import React, { useState, useEffect } from "react";
import { FaUsers } from "react-icons/fa";

const VisiMisi = () => {
  const [jumlahPengguna, setJumlahPengguna] = useState(1000400);

  useEffect(() => {
    // Simulasi API call untuk mendapatkan jumlah pengguna KIR
    const fetchData = async () => {
      const response = await new Promise((resolve) =>
        setTimeout(() => resolve({ data: 1000400 }), 1000)
      );
      setJumlahPengguna(response.data);
    };
    fetchData();
  }, []);

  return (
    <div className="p-10 bg-gray-100 min-h-screen flex flex-col items-center">
      {/* Booking KIR Online */}
      <div className="bg-gradient-to-r from-blue-800 to-purple-700 p-8 rounded-lg shadow-lg text-white w-full max-w-4xl">
        <h2 className="text-2xl font-bold text-center">Useful Online Services</h2>
        <h3 className="text-xl font-semibold text-center mt-2">Booking Kir Online</h3>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="bg-white text-black p-4 rounded-lg shadow-md">
            <p>Pemohon masuk ke halaman Website:</p>
            <a
              href="http://bookir.Tangerangselatankota.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              bookir.Tangerangselatankota.go.id
            </a>
          </div>
          <div className="bg-purple-300 p-4 rounded-lg shadow-md">
            <p>Pemohon Menginputkan nomor uji kendaraan, rencana tanggal pengujian dan sesi pengujian</p>
          </div>
          <div className="bg-green-300 p-4 rounded-lg shadow-md">
            <p>Pemohon melakukan pembayaran biaya uji melalui QRIS atau Virtual Account yang muncul pada aplikasi</p>
          </div>
        </div>
      </div>

      {/* Jumlah Pengguna KIR */}
      <div className="bg-gradient-to-r from-blue-800 to-purple-700 p-6 rounded-lg shadow-lg text-white flex flex-col items-center justify-center w-full max-w-xs mt-6">
        <FaUsers className="text-4xl" />
        <div className="text-3xl font-bold">{jumlahPengguna.toLocaleString()}</div>
        <p className="text-lg">Jumlah Orang menggunakan KIR</p>
      </div>

      {/* Visi & Misi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 w-full max-w-4xl">
        <div className="bg-gradient-to-r from-blue-800 to-blue-500 p-6 rounded-lg shadow-lg text-white">
          <h2 className="text-xl font-bold">Visi</h2>
          <p>
            Menjadi instansi yang unggul dalam pengelolaan transportasi yang berkelanjutan, aman, dan modern, guna mendukung pembangunan dan kesejahteraan masyarakat Tangerang Selatan.
          </p>
        </div>
        <div className="bg-gradient-to-r from-purple-700 to-purple-500 p-6 rounded-lg shadow-lg text-white">
          <h2 className="text-xl font-bold">Misi</h2>
          <p>
            Menyediakan Layanan Transportasi yang Aman dan Nyaman: Menerapkan standar keselamatan dan kenyamanan dalam seluruh moda transportasi untuk menciptakan pengalaman perjalanan yang positif bagi masyarakat.
          </p>
        </div>
      </div>
    </div>
  );
};

export default VisiMisi;