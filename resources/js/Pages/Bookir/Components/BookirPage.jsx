export default function BookirPage({ onNext, onBack }) {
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
                <div className="bg-white bg-opacity-40 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-90">
                    <h2 className="text-2xl font-bold text-center mb-6 text-black">
                        Masuk
                    </h2>
                    <div className="flex justify-center mb-4 space-x-4 text-black">
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="loginMethod"
                                defaultChecked
                                className="mr-2"
                            />
                            No. Whatsapp
                        </label>
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="loginMethod"
                                className="mr-2"
                            />
                            Alamat Email
                        </label>
                    </div>
                    <input
                        type="text"
                        placeholder="Masukkan Email / Whatsapp"
                        className="w-full p-2 rounded-md mb-4 border border-gray-300"
                    />
                    <p className="text-xs mb-6 text-black">
                        *Gunakan alamat Email atau nomor Whatsapp
                    </p>
                    <button
                        onClick={onNext}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md"
                    >
                        Login
                    </button>
                </div>
            </div>
        </div>
    );
}
