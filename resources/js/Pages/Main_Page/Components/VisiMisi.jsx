import React from "react";
import CardBooking from "./Sub/CardBooking";

const data = [
    {
        title: "1",
        content: (
            <>
                Pemohonan masuk ke halaman Website:{" "}
                <a
                    className="underline"
                    href="http://bookir.tangerangselatankota.go.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    http://bookir.tangerangselatankota.go.id/
                </a>
            </>
        ),
        gradient: "from-blue-500 to-purple-500",
    },
    {
        title: "2",
        content:
            "Pemohonan Menginputkan nomor uji kendaraan, rencana tanggal pengujian dan sesi pengujian",
        gradient: "from-purple-500 to-teal-500",
    },
    {
        title: "3",
        content:
            "Pemohonan melakukan pembayaran biaya uji melalui QRIS atau Virtual Account yang muncul pada aplikasi",
        gradient: "from-purple-500 to-lime-500",
    },
    {
        title: "4",
        content:
            "Setelah pembayaran diterima, aplikasi akan mengeluarkan kode booking dalam bentuk QRCODE",
        gradient: "from-purple-500 to-amber-500",
    },
    {
        title: "5",
        content:
            "Pada tanggal pengujian yang sudah ditentukan pemohon datang ke gedung pengujian UPTD PKB Dishub Tangsel dan melakukan check in dengan scan QRCODE booking online",
        gradient: "from-blue-500 to-yellow-500",
    },
    {
        title: "6",
        content:
            "Pemohonan masuk ke gedung pengujian untuk melakukan uji kendaraan",
        gradient: "from-blue-500 to-green-500",
    },
];

const VisiMisi = () => {
    return (
        <div className="bg-gray-100 py-24 sm:py-32">
            <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
                <h2 className="text-center text-base font-semibold text-indigo-600">
                    Useful Online Services
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-center text-4xl font-semibold tracking-tight text-balance text-gray-950 sm:text-5xl">
                    Booking Kir Online
                </p>

                <div className="w-full h-full mx-auto my-10 bg-gray-200 backdrop-blur-md rounded-lg relative z-[1] shadow-lg">
                    <div className="flex items-center p-2.5">
                        {["#ff605c", "#ffbd44", "#00ca4e"].map((color, i) => (
                            <div key={i} className="px-1">
                                <span
                                    className="inline-block w-2.5 h-2.5 rounded-full"
                                    style={{ backgroundColor: color }}
                                ></span>
                            </div>
                        ))}
                    </div>

                    <div className="p-4">
                        <div className="container mx-auto px-4 py-8 max-w-6xl">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {data.map((item, idx) => (
                                    <CardBooking
                                        key={idx}
                                        title={item.title}
                                        content={item.content}
                                        gradient={item.gradient}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VisiMisi;
