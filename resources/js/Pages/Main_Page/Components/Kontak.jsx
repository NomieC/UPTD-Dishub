import React from "react";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

const Kontak = () => {
  return (
    <div className="flex flex-col items-center p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Hubungi Kami</h1>
      
      {/* Informasi Kontak */}
      <div className="flex flex-col md:flex-row justify-center items-center text-center md:text-left space-y-2 md:space-y-0 md:space-x-6 mb-6">
        <div className="flex items-center space-x-3">
          <FaMapMarkerAlt className="text-red-500" />
          <p>Jl. Raya Serpong KM 0+400 Serpong, Kec. Serpong, Kota Tangerang Selatan, Banten 15314</p>
        </div>
        <div className="flex items-center space-x-3">
          <FaPhone className="text-green-500" />
          <p>(021) 7565366</p>
        </div>
        <div className="flex items-center space-x-3">
          <FaEnvelope className="text-gray-500" />
          <p>dishub@tangerangselatankota.go.id</p>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row bg-white shadow-lg rounded-lg p-6 w-full max-w-4xl">
        {/* Formulir Kontak */}
        <div className="w-full md:w-1/2 p-4 bg-gradient-to-b from-blue-200 to-gray-100 rounded-lg">
          <h2 className="text-2xl font-semibold text-center mb-4">Hubungi Kami</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-gray-700">Nama</label>
              <input type="text" placeholder="Nama" className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-gray-700">No. Handphone</label>
              <input type="text" placeholder="No. Handphone" className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-gray-700">Email</label>
              <input type="email" placeholder="Email" className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-gray-700">Isi Pesan</label>
              <textarea placeholder="Isi Pesan" className="w-full p-2 border rounded h-24"></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
              Kirim Pesan
            </button>
          </form>
        </div>
        
        {/* Peta Lokasi */}
        <div className="w-full md:w-1/2 p-4 flex justify-center items-center">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31693.866527203653!2d106.700866!3d-6.290065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fb75df3f6c4f%3A0x3039d80b220c0a0!2sTangerang%20Selatan%2C%20Banten!5e0!3m2!1sen!2sid!4v1649876543210!5m2!1sen!2sid"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Kontak;
