import { useState } from "react";
import QRBookingPage from "./QRBookingPage"; // pastikan path-nya benar

export default function PembayaranSuksesPage({ onBack }) {
    const [showQR, setShowQR] = useState(false);

    if (showQR) {
        return <QRBookingPage onBack={() => setShowQR(false)} />;
    }

    return (
        <div
            className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: "url('/images/bg.png')" }}
        >
            <div className="absolute inset-0 bg-grey bg-opacity-50"></div>

            <button
                onClick={onBack}
                className="absolute top-4 left-4 bg-white bg-opacity-70 hover:bg-opacity-100 text-black px-4 py-2 rounded-md shadow-md"
            >
                ← Back
            </button>

            <div className="relative bg-white bg-opacity-20 backdrop-blur-md p-8 rounded-2xl shadow-2xl flex flex-col items-center">
                <h2 className="text-2xl font-bold text-white mb-6">
                    Pembayaran Berhasil
                </h2>
                <img
                    src="/images/centang.jpg"
                    alt="Success"
                    className="w-48 h-48 mb-6"
                />
                <button
                    onClick={() => setShowQR(true)}
                    className="bg-black hover:bg-gray-800 text-white font-bold py-2 px-6 rounded-md"
                >
                    Tampilkan QR
                </button>
            </div>
        </div>
    );
}
