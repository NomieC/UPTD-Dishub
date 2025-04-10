import React from "react";
import CardBooking from "./Sub/CardBooking";
import { motion } from "framer-motion";
import { textVariant, fadeIn } from "@/motion";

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

const ArrowIcon = ({ direction }) => {
    if (direction === "right") {
        return (
            <div className="absolute top-1/2 -right-6 transform -translate-y-1/2 text-2xl text-gray-500">
                ➜
            </div>
        );
    } else if (direction === "down") {
        return (
            <div className="absolute left-1/2 top-full transform -translate-x-1/2 text-2xl text-gray-500 mt-2">
                ⬇
            </div>
        );
    }
    return null;
};

const VisiMisi = () => {
    return (
        <div className="bg-gray-100 py-24 sm:py-32">
            <div className="relative isolate mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
                <motion.h2
                    variants={fadeIn("up", "tween", 0.2, 1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.25 }}
                    className="text-center text-base font-semibold text-indigo-600"
                >
                    Useful Online Services
                </motion.h2>
                <motion.p
                    variants={fadeIn("up", "tween", 0.2, 1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.25 }}
                    className="mx-auto mt-2 max-w-lg text-center text-4xl font-semibold tracking-tight text-balance text-gray-950 sm:text-5xl"
                >
                    Booking Kir Online
                </motion.p>

                <motion.div
                    variants={fadeIn("up", "tween", 0.2, 1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: false, amount: 0.25 }}
                    className="w-full h-full mx-auto my-10 bg-white/30 backdrop-blur-2xl border border-white/40 rounded-lg relative z-[1] shadow-lg"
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

                    <div className="p-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative">
                            {data.map((item, idx) => {
                                const isLast = idx === data.length - 1;
                                const isEndOfRow = (idx + 1) % 3 === 0;

                                return (
                                    <div key={idx} className="relative">
                                        <CardBooking
                                            title={item.title}
                                            content={item.content}
                                            gradient={item.gradient}
                                        />

                                        {/* Panah ke kanan */}
                                        {/* {!isEndOfRow &&
                                            idx < data.length - 1 && (
                                                <ArrowIcon direction="right" />
                                            )} */}

                                        {/* Panah ke bawah */}
                                        {/* {isEndOfRow && !isLast && (
                                            <ArrowIcon direction="down" />
                                        )} */}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Tombol Pendaftaran */}
                        <div className="mt-6 text-center">
                            <a
                                href="http://bookir.tangerangselatankota.go.id/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block relative px-6 py-3 font-semibold text-white rounded-full
                                            bg-gradient-to-r from-indigo-500 to-violet-600
                                    shadow-lg hover:shadow-[0_0_25px_5px_rgba(99,102,241,0.6)]
                                    transition-all duration-300
                                    before:absolute before:inset-0 before:rounded-full
                                    before:bg-indigo-500/30 before:blur-xl before:opacity-60
                                    before:animate-pulse"
                            >
                                Pendaftaran Bookir
                            </a>
                        </div>
                    </div>
                </motion.div>
                <div
                    aria-hidden="true"
                    className=" absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-38rem)]"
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
