import React from "react";
import SOPCard from "./sub/SOPCard";

const data = [
    {
        title: "SOP Pengaturan Lalu Lintas",
        content: (
            <>
                <p>
                    <strong>Tujuan: </strong>
                    Mengatur kelancaran lalu lintas serta meminimalisir
                    kecelakaan dan kemacetan.
                </p>
                <p>
                    <strong>Prosedur:</strong>
                </p>
                <ul className="list-disc ml-6 text-white">
                    <li>
                        Melakukan survei lalu lintas untuk mengidentifikasi
                        titik rawan kemacetan.
                    </li>
                    <li>
                        Menyusun dan mengimplementasikan rekayasa lalu lintas,
                        seperti pemasangan rambu lalu lintas, marka jalan, dan
                        traffic light.
                    </li>
                    <li>
                        Mengkoordinasikan pengaturan lalu lintas dengan pihak
                        kepolisian dan instansi terkait.
                    </li>
                    <li>
                        Melakukan evaluasi berkala terhadap efektivitas
                        pengaturan lalu lintas.
                    </li>
                </ul>
            </>
        ),
        image: "/images/debug.jpg",
    },
    {
        title: "SOP Pengujian Kendaraan Bermotor (KIR)",
        content: (
            <>
                <p>
                    <strong>Tujuan: </strong>
                    Memastikan kendaraan yang beroperasi memenuhi standar
                    keselamatan.
                </p>
                <p>
                    <strong>Prosedur:</strong>
                </p>
                <ul className="list-disc ml-6 text-white">
                    <li>
                        Pendaftaran dan verifikasi dokumen kendaraan oleh
                        pemilik kendaraan.
                    </li>
                    <li>
                        Pelaksanaan pengujian teknis kendaraan, meliputi
                        pemeriksaan rem, lampu, klakson, dan emisi gas buang.
                    </li>
                    <li>
                        Pemberian sertifikat KIR jika kendaraan memenuhi
                        standar; kendaraan yang tidak memenuhi standar akan
                        diberikan catatan perbaikan.
                    </li>
                    <li>
                        Pencatatan hasil pengujian dalam sistem administrasi
                        Dinas Perhubungan.
                    </li>
                </ul>
            </>
        ),
        image: "/images/debug.jpg",
    },
    {
        title: "SOP Perizinan Transportasi",
        content: (
            <>
                <p>
                    <strong>Tujuan: </strong>
                    Mengatur proses penerbitan izin operasional bagi penyedia
                    layanan transportasi.
                </p>
                <p>
                    <strong>Prosedur:</strong>
                </p>
                <ul className="list-disc ml-6 text-white">
                    <li>Pemohon mengajukan permohonan izin.</li>
                    <li>Verifikasi dan evaluasi kelengkapan dokumen.</li>
                    <li>Pelaksanaan inspeksi lapangan jika diperlukan.</li>
                    <li>Penerbitan izin resmi oleh Dinas Perhubungan.</li>
                </ul>
            </>
        ),
        image: "/images/debug.jpg",
    },
    {
        title: "SOP Perizinan Transportasi",
        content: (
            <>
                <p>
                    <strong>Tujuan: </strong>
                    Mengatur proses penerbitan izin operasional bagi penyedia
                    layanan transportasi.
                </p>
                <p>
                    <strong>Prosedur:</strong>
                </p>
                <ul className="list-disc ml-6 text-white">
                    <li>
                        Pemohon mengajukan permohonan izin dengan melampirkan
                        dokumen persyaratan.
                    </li>
                    <li>
                        Verifikasi dan evaluasi dokumen serta kelayakan
                        operasional oleh petugas.
                    </li>
                    <li>
                        Pelaksanaan inspeksi lapangan jika diperlukan untuk
                        memastikan kepatuhan terhadap regulasi.
                    </li>
                    <li>
                        Penerbitan surat izin operasional bagi pemohon yang
                        memenuhi persyaratan.
                    </li>
                </ul>
            </>
        ),
        image: "/images/debug.jpg",
    },
    {
        title: "SOP Pengelolaan Terminal dan Angkutan Umum",
        content: (
            <>
                <p>
                    <strong>Tujuan: </strong>
                    Menjaga ketertiban dan kenyamanan di terminal serta angkutan
                    umum.
                </p>
                <p>
                    <strong>Prosedur:</strong>
                </p>
                <ul className="list-disc ml-6 text-white">
                    <li>
                        Monitoring dan pengawasan kegiatan di terminal oleh
                        petugas Dinas.
                    </li>
                    <li>
                        Pengaturan jadwal keberangkatan dan kedatangan angkutan
                        umum.
                    </li>
                    <li>
                        Penegakan aturan bagi operator angkutan umum yang
                        melanggar ketentuan.
                    </li>
                    <li>
                        Penyediaan fasilitas terminal yang memadai, seperti
                        ruang tunggu, toilet, dan informasi jadwal.
                    </li>
                </ul>
            </>
        ),
        image: "/images/debug.jpg",
    },
    {
        title: "SOP Penanganan Keluhan Masyarakat",
        content: (
            <>
                <p>
                    <strong>Tujuan: </strong>
                    Menyediakan mekanisme bagi masyarakat untuk menyampaikan
                    keluhan terkait layanan transportasi.
                </p>
                <p>
                    <strong>Prosedur:</strong>
                </p>
                <ul className="list-disc ml-6 text-white">
                    <li>
                        Masyarakat menyampaikan keluhan melalui media yang
                        disediakan (telepon, email, atau langsung ke kantor).
                    </li>
                    <li>Petugas menerima dan mencatat keluhan dalam sistem.</li>
                    <li>
                        Penyelidikan dan penanganan keluhan oleh tim terkait.
                    </li>
                    <li>
                        Memberikan tanggapan dan solusi kepada pelapor dalam
                        jangka waktu yang ditentukan.
                    </li>
                </ul>
            </>
        ),
        image: "/images/debug.jpg",
    },
    {
        title: "SOP Kampanye Keselamatan Transportasi",
        content: (
            <>
                <p>
                    <strong>Tujuan: </strong>
                    Meningkatkan kesadaran masyarakat tentang pentingnya
                    keselamatan berlalu lintas.
                </p>
                <p>
                    <strong>Prosedur:</strong>
                </p>
                <ul className="list-disc ml-6 text-white">
                    <li>
                        Penyusunan materi kampanye keselamatan berlalu lintas.
                    </li>
                    <li>
                        Pelaksanaan sosialisasi melalui media massa, seminar,
                        dan kegiatan lapangan.
                    </li>
                    <li>
                        Evaluasi dampak kampanye terhadap perilaku pengguna
                        jalan.
                    </li>
                    <li>
                        Melakukan pembaruan materi kampanye berdasarkan hasil
                        evaluasi.
                    </li>
                </ul>
            </>
        ),
        image: "/images/debug.jpg",
    },
];

const SOPPelayanan = () => {
    return (
        <div className="relative py-24 mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-32">
            {data.map((item, index) => (
                <SOPCard
                    key={index}
                    title={item.title}
                    content={item.content}
                    image={item.image}
                />
            ))}
        </div>
    );
};

export default SOPPelayanan;
