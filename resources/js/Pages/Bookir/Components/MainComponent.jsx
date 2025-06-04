import { useState } from "react";
import BookirPage from "./BookirPage";
import DaftarPage from "./DaftarPage";
import PembayaranPage from "./PembayaranPage";
import PembayaranSuksesPage from "./PembayaranSuksesPage";

export default function MainComponent() {
    const [page, setPage] = useState("bookir"); // halaman awal

    return (
        <>
            {page === "bookir" && (
                <BookirPage
                    onNext={() => setPage("daftar")}
                    onBack={() => console.log("Tidak ada halaman sebelumnya")}
                />
            )}
            {page === "daftar" && (
                <DaftarPage
                    onNext={() => setPage("pembayaran")}
                    onBack={() => setPage("bookir")}
                />
            )}
            {page === "pembayaran" && (
                <PembayaranPage
                    onNext={() => setPage("sukses")}
                    onBack={() => setPage("daftar")}
                />
            )}
            {page === "sukses" && (
                <PembayaranSuksesPage onBack={() => setPage("pembayaran")} />
            )}
        </>
    );
}
