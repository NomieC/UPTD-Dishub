import { useState } from "react";
import BookirPage from "./BookirPage";
import DaftarPage from "./DaftarPage";
import PembayaranPage from "./PembayaranPage";
import PembayaranSuksesPage from "./PembayaranSuksesPage";

export default function MainComponent() {
    const [pageStack, setPageStack] = useState(["bookir"]); // menggunakan stack

    const currentPage = pageStack[pageStack.length - 1];

    const goToNext = (nextPage) => {
        setPageStack([...pageStack, nextPage]);
    };

    const goBack = () => {
        if (pageStack.length > 1) {
            setPageStack(pageStack.slice(0, -1));
        } else {
            console.log("Tidak ada halaman sebelumnya");
        }
    };

    return (
        <>
            {currentPage === "bookir" && (
                <BookirPage onNext={() => goToNext("daftar")} onBack={goBack} />
            )}
            {currentPage === "daftar" && (
                <DaftarPage
                    onNext={() => goToNext("pembayaran")}
                    onBack={goBack}
                />
            )}
            {currentPage === "pembayaran" && (
                <PembayaranPage
                    onNext={() => goToNext("sukses")}
                    onBack={goBack}
                />
            )}
            {currentPage === "sukses" && (
                <PembayaranSuksesPage onBack={goBack} />
            )}
        </>
    );
}
