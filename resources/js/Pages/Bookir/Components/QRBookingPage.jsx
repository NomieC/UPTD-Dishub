// components/QRBookingPage.jsx
export default function QRBookingPage({ onBack }) {
    return (
        <div
            className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: "url('/images/bg.png')" }} // ganti dengan background sesuai
        >
            <div className="absolute inset-0 bg-grey bg-opacity-50"></div>

            <button
                onClick={onBack}
                className="absolute top-4 left-4 bg-white bg-opacity-70 hover:bg-opacity-100 text-black px-4 py-2 rounded-md shadow-md"
            >
                ← Back
            </button>

            <div className="relative bg-white bg-opacity-20 backdrop-blur-md p-8 rounded-2xl shadow-2xl flex flex-col items-center w-[340px]">
                <h2 className="text-white text-lg font-semibold mb-4">
                    Nomor booking anda <span className="font-bold">#50</span>
                </h2>
                <img
                    src="/images/QR.jpg" // ganti dengan QR yang kamu upload
                    alt="QR Code"
                    className="w-48 h-48 mb-4"
                />
                <div className="text-white text-sm text-left mb-4 w-full px-2">
                    <p>
                        <span className="font-bold">Nomor uji</span>: 01100101
                    </p>
                    <p>
                        <span className="font-bold">Tanggal reservasi</span>: 26
                        FEB 2025
                    </p>
                    <p>
                        <span className="font-bold">Sesi reservasi</span>: 08.00
                        - 11.00
                    </p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md">
                    Cek status
                </button>
            </div>
        </div>
    );
}
