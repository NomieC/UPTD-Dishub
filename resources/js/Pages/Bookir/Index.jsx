import { useState } from "react";
import BookirPage from "./components/BookirPage";
import DaftarPage from "./components/DaftarPage";
import PembayaranPage from "./components/PembayaranPage";
import PembayaranSuksesPage from "./components/PembayaranSuksesPage";

export default function Index() {
    const [currentPage, setCurrentPage] = useState("landing");

    if (currentPage === "bookir")
        return <BookirPage onNext={() => setCurrentPage("daftar")} />;
    if (currentPage === "daftar")
        return <DaftarPage onNext={() => setCurrentPage("pembayaran")} />;
    if (currentPage === "pembayaran")
        return <PembayaranPage onNext={() => setCurrentPage("sukses")} />;
    if (currentPage === "sukses") return <PembayaranSuksesPage />;

    return (
        <div
            className="min-h-screen bg-cover bg-center flex items-center justify-center"
            style={{
                backgroundImage: "url('/images/bg.png')",
            }}
        >
            <div className="text-center text-white bg-white bg-opacity-30 p-10 rounded-2xl shadow-lg">
                <h1 className="text-5xl font-bold text-yellow-400 mb-6">
                    Selamat Datang
                </h1>
                <h2 className="text-2xl font-semibold mb-2">
                    Dilayanan Booking Online KIR
                    <br />
                    Kota Tangerang Selatan
                </h2>
                <p className="mb-6 text-sm">
                    Unit Pelaksanaan Teknis Daerah (UPTD) Pengujian Kendaraan
                    Bermotor (PKB) Kota Tangerang Selatan
                </p>
                <button
                    onClick={() => setCurrentPage("bookir")}
                    className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-2 px-6 rounded-full shadow-md transition"
                >
                    Daftar ➔
                </button>
            </div>
        </div>
    );
}
