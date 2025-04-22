import {
    FaInstagram,
    FaYoutube,
    FaTwitter,
    FaEnvelope,
    FaPhone,
} from "react-icons/fa";


const Footer = () => {
    return (
        <footer id="footer" className="bg-gray-200/50 backdrop-blur-lg text-black mt-10">
            <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-10 border-b border-gray-300">
                {/* Kiri: Logo dan Kontak */}
                <div>
                    <div className="flex items-center gap-4 mb-4">
                        <img src="/logo1.png" alt="Logo 1" className="h-12" />
                        <img src="/logo2.png" alt="Logo 2" className="h-12" />
                    </div>
                    <p className="text-sm mb-3">
                        Jl. Raya Serpong No.1, Setu, Kec. Setu, Kota Tangerang
                        Selatan, Banten 15310
                    </p>
                    <p className="flex items-center gap-2 text-sm mb-1">
                        <FaEnvelope /> dishub@tangerangselatankota.go.id
                    </p>
                    <p className="flex items-center gap-2 text-sm mb-3">
                        <FaPhone /> 021-75856366
                    </p>
                    <div className="flex gap-4 mt-4 text-xl">
                        <a href="#">
                            <FaInstagram />
                        </a>
                        <a href="#">
                            <FaYoutube />
                        </a>
                        <a href="#">
                            <FaTwitter />
                        </a>
                    </div>
                </div>

                {/* Tengah: Profil & Kelembagaan */}
                <div className="grid grid-cols-2 gap-6 text-sm">
                    <div>
                        <h4 className="font-semibold mb-2">Profil</h4>
                        <ul className="space-y-1">
                            <li>
                                <a href="#">Sejarah dan Visi Misi</a>
                            </li>
                            <li>
                                <a href="#">Struktur Organisasi</a>
                            </li>
                            <li>
                                <a href="#">Tugas Pokok dan Fungsi</a>
                            </li>
                            <li>
                                <a href="#">Pejabat Struktural</a>
                            </li>
                            <li>
                                <a href="#">Standar Pelayanan</a>
                            </li>
                            <li>
                                <a href="#">Renstra / Renja / Lakip</a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">Kelembagaan</h4>
                        <ul className="space-y-1">
                            <li>
                                <a href="#">Sekretariat</a>
                            </li>
                            <li>
                                <a href="#">Bidang - Bidang</a>
                            </li>
                            <li>
                                <a href="#">Unit Pelayanan Teknis</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Kanan: Drop Berita & PIPD */}
                <div className="grid grid-cols-2 gap-6 text-sm">
                    <div>
                        <h4 className="font-semibold mb-2">Drop Berita</h4>
                        <ul className="space-y-1">
                            <li>
                                <a href="#">Berita dan Kegiatan</a>
                            </li>
                            <li>
                                <a href="#">Artikel</a>
                            </li>
                            <li>
                                <a href="#">Lab Rapat</a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2">PIPD</h4>
                        <ul className="space-y-1">
                            <li>
                                <a href="#">Profil PPID</a>
                            </li>
                            <li>
                                <a href="#">Dokumentasi Kegiatan</a>
                            </li>
                            <li>
                                <a href="#">Produk Hukum</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
