import React, { useState, useEffect } from "react";
import { FaUsers } from "react-icons/fa";

const VisiMisi = () => {
    return (
        <div className="bg-gray-50 py-24 sm:py-32">
            <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
                <h2 className="text-center text-base/7 font-semibold text-indigo-600">
                    Useful Online Services
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-center text-4xl font-semibold tracking-tight text-balance text-gray-950 sm:text-5xl">
                    Booking Kir Online
                </p>
                <div className="w-full h-full mx-auto my-10 bg-gray-200 rounded-lg relative z-[1] shadow-lg">
                    <div className="flex items-center p-2.5">
                        <div className="px-1">
                            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#ff605c]"></span>
                        </div>
                        <div className="px-1">
                            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#ffbd44]"></span>
                        </div>
                        <div className="px-1">
                            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#00ca4e]"></span>
                        </div>
                    </div>
                    <div className="p-4">
                        <div class="container mx-auto px-4 py-8 max-w-6xl">
                            <div class="grid grid-cols-3 gap-10">
                                <div class="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-6 shadow-lg text-white">
                                    <h2 class="text-xl font-semibold mb-2">
                                        1
                                    </h2>
                                    <p class="text-gray-200">
                                        Pemohonan masuk ke halaman Website:{" "}
                                        <a href="http://bookir.tangerangselatankota.go.id/">
                                            http://bookir.tangerangselatankota.go.id/
                                        </a>
                                    </p>
                                </div>

                                <div class="bg-gradient-to-r from-yellow-500 to-teal-500 rounded-lg p-6 shadow-lg text-white">
                                    <h2 class="text-xl font-semibold mb-2">
                                        2
                                    </h2>
                                    <p class="text-gray-200">
                                        Pemohonan Menginputkan nomor uji
                                        kendaraan, rencana tanggal pengujian dan
                                        sesi pengujian
                                    </p>
                                </div>

                                <div class="bg-gradient-to-r from-green-500 to-lime-500 rounded-lg p-6 shadow-lg text-white">
                                    <h2 class="text-xl font-semibold mb-2">
                                        3
                                    </h2>
                                    <p class="text-gray-200">
                                        Pemohonan melakukan pembayaran biaya uji
                                        melalui QRIS atau Virtual Account yang
                                        muncul pada aplikasi
                                    </p>
                                </div>

                                <div class="bg-gradient-to-r from-green-500 to-amber-600 rounded-lg p-6 shadow-lg text-white">
                                    <h2 class="text-xl font-semibold mb-2">
                                        4
                                    </h2>
                                    <p class="text-gray-200">
                                        Setelah pembayaran diterima, aplikasi
                                        akan mengeluarkan kode booking dalam
                                        bentuk QRCODE
                                    </p>
                                </div>

                                <div class="bg-gradient-to-r from-blue-500 to-yellow-500 rounded-lg p-6 shadow-lg text-white">
                                    <h2 class="text-xl font-semibold mb-2">
                                        5
                                    </h2>
                                    <p class="text-gray-200">
                                        Pada tanggal pengujian yang sudah
                                        ditentukan pemohon datang ke gedung
                                        pengujian UPTD PKB Dishub Tangsel dan
                                        melakukan check in dengan scam QRCODE
                                        booking online
                                    </p>
                                </div>

                                <div class="bg-gradient-to-r from-blue-500 to-green-500 rounded-lg p-6 shadow-lg text-white">
                                    <h2 class="text-xl font-semibold mb-2">
                                        6
                                    </h2>
                                    <p class="text-gray-200">
                                        Pemohonan masuk ke gedung pengujian
                                        untuk melakukan uji kendaraan
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VisiMisi;
