export default function DaftarPage({ onNext, onBack }) {
    return (
        <div
            className="relative min-h-screen bg-cover bg-center"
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

            <div className="relative flex items-center justify-center min-h-screen px-6">
                <div className="bg-white bg-opacity-30 backdrop-blur-md p-8 rounded-xl shadow-lg w-full max-w-md border border-white/20">
                    <h2 className="text-2xl font-bold text-center mb-6 text-white">
                        Pendaftaran
                    </h2>
                    <label className="block mb-2 text-white">Nomor uji</label>
                    <input
                        type="text"
                        placeholder="0000xx0xxxx"
                        className="w-full p-2 mb-4 rounded-md border border-gray-300 bg-white/70 text-black"
                    />
                    <label className="block mb-2 text-white">
                        Tanggal reservasi
                    </label>
                    <div className="relative mb-4">
                        <input
                            type="date"
                            className="w-full p-2 pl-10 rounded-md border border-gray-300 bg-white/70 text-black"
                        />
                        <span className="absolute left-3 top-2.5 text-gray-500">
                            📅
                        </span>
                    </div>
                    <label className="block mb-2 text-white">
                        Sesi reservasi
                    </label>
                    <select className="w-full p-2 mb-6 rounded-md border border-gray-300 bg-white/70 text-black">
                        <option value="">Tekan untuk memilih</option>
                        <option value="pagi">Pagi 07.00 - 11.00</option>
                        <option value="siang">Siang 13.00 - 15.00</option>
                        <option value="sore">Sore 16.00 - 17.00</option>
                    </select>
                    <button
                        onClick={onNext}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md"
                    >
                        Daftar
                    </button>
                </div>
            </div>
        </div>
    );
}
