export default function PembayaranPage({ onNext, onBack }) {
    return (
        <div
            className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
            style={{ backgroundImage: "url('/images/bg.png')" }}
        >
            <div className="absolute inset-0 bg-grey bg-opacity-50"></div>

            {/* Tombol Back */}
            <button
                onClick={onBack}
                className="absolute top-4 left-4 bg-white bg-opacity-70 hover:bg-opacity-100 text-black px-4 py-2 rounded-md shadow-md"
            >
                ← Back
            </button>

            <div className="relative bg-white bg-opacity-20 backdrop-blur-md p-8 rounded-2xl shadow-2xl flex flex-col items-center">
                <h2 className="text-2xl font-bold text-white mb-6">
                    Pembayaran
                </h2>
                <img
                    src="/images/QR.jpg"
                    alt="QR Code"
                    className="w-60 h-60 mb-6"
                />
                <button
                    onClick={onNext}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-md"
                >
                    Cek status
                </button>
            </div>
        </div>
    );
}
