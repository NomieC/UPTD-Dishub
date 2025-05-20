// resources/js/Pages/Dokumentasi/Index.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const docs = [
    {
        id: "intro",
        title: "Introduction",
        content:
            "Selamat datang di halaman dokumentasi. Ini adalah panduan awal untuk memahami sistem kami.",
    },
    {
        id: "setup",
        title: "Setup",
        content:
            "Langkah pertama adalah menginstal dependensi dengan `npm install` dan menjalankan `npm run dev`.",
    },
    {
        id: "api",
        title: "API",
        content:
            "Kami menyediakan endpoint API publik yang dapat digunakan untuk berbagai fitur.",
    },
];

export default function Index() {
    const [selectedId, setSelectedId] = useState(docs[0].id);
    const selectedDoc = docs.find((doc) => doc.id === selectedId);

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow p-6 hidden md:block">
                <h2 className="text-xl font-bold mb-4">Navigasi</h2>
                <ul className="space-y-2">
                    {docs.map((doc) => (
                        <li
                            key={doc.id}
                            onClick={() => setSelectedId(doc.id)}
                            className={`cursor-pointer p-2 rounded-lg hover:bg-blue-100 ${
                                selectedId === doc.id
                                    ? "bg-blue-200 font-semibold"
                                    : ""
                            }`}
                        >
                            {doc.title}
                        </li>
                    ))}
                </ul>
            </aside>

            {/* Konten */}
            <main className="flex-1 p-6">
                {/* Pencarian */}
                <div className="flex items-center gap-2 mb-6 border-b pb-3">
                    <Search className="text-gray-400" />
                    <input
                        type="text"
                        placeholder="Cari dokumentasi..."
                        className="flex-1 outline-none bg-transparent"
                    />
                </div>

                {/* Konten Dok */}
                <motion.div
                    key={selectedDoc.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <h1 className="text-3xl font-bold mb-4">
                        {selectedDoc.title}
                    </h1>
                    <p className="text-gray-700 text-lg">
                        {selectedDoc.content}
                    </p>
                </motion.div>
            </main>
        </div>
    );
}
