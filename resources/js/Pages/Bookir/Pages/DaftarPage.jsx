// src/pages/DaftarPage.jsx

export default function DaftarPage() {
    return (
        <div
            className="relative min-h-screen bg-cover bg-center"
            style={{
                backgroundImage: "url('/images/bg.png')",
            }}
        >
            {/* Overlay hitam transparan */}
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>

            {/* Card form */}
            <div className="relative flex items-center justify-center min-h-screen px-6">
                <div className="bg-white bg-opacity-30 backdrop-blur-md p-8 rounded-xl shadow-lg w-full max-w-md border border-white/20">
                    <h2 className="text-2xl font-bold text-center mb-6 text-white">
                        Pendaftaran
                    </h2>

                    {/* Input Nomor Uji */}
                    <label className="block mb-2 text-white">Nomor uji</label>
                    <input
                        type="text"
                        placeholder="0000xx0xxxx"
                        className="w-full p-2 mb-4 rounded-md border border-gray-300 bg-white/70 text-black"
                    />

                    {/* Input Tanggal */}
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

                    {/* Dropdown Sesi */}
                    <label className="block mb-2 text-white">
                        Sesi reservasi
                    </label>
                    <select className="w-full p-2 mb-6 rounded-md border border-gray-300 bg-white/70 text-black">
                        <option value="">Tekan untuk memilih</option>
                        <option value="pagi">Pagi</option>
                        <option value="siang">Siang</option>
                        <option value="sore">Sore</option>
                    </select>

                    {/* Tombol Daftar */}
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md">
                        Daftar
                    </button>
                </div>
            </div>
        </div>
    );
}
