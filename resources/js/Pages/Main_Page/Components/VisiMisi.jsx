import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/motion";

const CardBooking = ({ title, content }) => {
    return (
        <div
            className="bg-[#0C4474] text-white rounded-xl p-6 shadow-xl h-full flex flex-col 
                       transition-all duration-300 hover:shadow-[0_0_25px_5px_rgba(12,68,116,0.6)] 
                       hover:scale-[1.03]"
        >
            <div className="text-2xl md:text-3xl font-bold mb-3">{title}</div>
            <div className="text-sm md:text-base leading-relaxed">
                {content}
            </div>
        </div>
    );
};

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
    },
    {
        title: "2",
        content:
            "Pemohonan menginputkan nomor uji kendaraan, rencana tanggal pengujian dan sesi pengujian",
    },
    {
        title: "3",
        content:
            "Pemohonan melakukan pembayaran biaya uji melalui QRIS atau Virtual Account yang muncul pada aplikasi",
    },
    {
        title: "4",
        content:
            "Setelah pembayaran diterima, aplikasi akan mengeluarkan kode booking dalam bentuk QRCODE",
    },
    {
        title: "5",
        content:
            "Pada tanggal pengujian yang sudah ditentukan pemohon datang ke gedung pengujian UPTD PKB Dishub Tangsel dan melakukan check in dengan scan QRCODE booking online",
    },
    {
        title: "6",
        content:
            "Pemohonan masuk ke gedung pengujian untuk melakukan uji kendaraan",
    },
];

const VisiMisi = () => {
    return (
        <div className="bg-gray-100 pb-24">
            <div className="relative isolate mx-auto max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8">
                <motion.h2
                    variants={fadeIn("up", "tween", 0.2, 1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="text-center text-sm sm:text-base font-semibold text-indigo-600"
                >
                    Useful Online Services
                </motion.h2>
                <motion.p
                    variants={fadeIn("up", "tween", 0.2, 1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="mx-auto mt-2 max-w-xl text-center text-3xl sm:text-5xl font-bold tracking-tight text-gray-950"
                >
                    Booking Kir Online
                </motion.p>

                <motion.div
                    variants={fadeIn("up", "tween", 0.2, 1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="w-full my-10 bg-white/30 backdrop-blur-3xl border border-white/40 rounded-lg shadow-lg relative z-[1]"
                >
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

                    <div className="p-4 sm:p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {data.map((item, idx) => (
                                <CardBooking
                                    key={idx}
                                    title={item.title}
                                    content={item.content}
                                />
                            ))}
                        </div>

                        {/* Tombol Pendaftaran */}
                        <div className="mt-8 text-center">
                            <a
                                href="http://bookir.tangerangselatankota.go.id/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block relative px-6 py-3 font-semibold text-white rounded-full
            bg-[#0C4474]
            shadow-lg hover:shadow-[0_0_25px_5px_rgba(37,99,235,0.6)]
            transition-all duration-300
            before:absolute before:inset-0 before:rounded-full
            before:bg-blue-600/30 before:blur-xl before:opacity-60
            before:animate-pulse"
                            >
                                Pendaftaran Bookir
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* Background blur decor */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-38rem)]"
                >
                    <div
                        style={{
                            clipPath:
                                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                        }}
                        className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-purple-400 to-indigo-400 opacity-75 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
                    />
                </div>
            </div>
        </div>
    );
};

export default VisiMisi;
