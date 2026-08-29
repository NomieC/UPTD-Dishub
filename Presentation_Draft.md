# Draft Poin Presentasi Magang UPTD PKB Dishub Kota Tangerang Selatan

Draf ini disusun berdasarkan struktur dan referensi dokumen presentasi sebelumnya, dengan menyesuaikan seluruh konten berdasarkan laporan magang terbaru Anda yang berjudul **"Pengembangan Website Company Profile UPTD PKB Dinas Perhubungan Kota Tangerang Selatan"**.

---

### **Slide 1: Halaman Judul (Title Slide)**
*   **Judul:** Pengembangan *Website Company Profile* UPTD PKB Dinas Perhubungan Kota Tangerang Selatan
*   **Subjudul:** Laporan Pelaksanaan *Career Acceleration Program* (Magang)
*   **Disusun Oleh:** Fidel Brian Dava (NIM: 00000073866)
*   **Program Studi:** Informatika, Fakultas Teknik dan Informatika, Universitas Multimedia Nusantara
*   **Dosen Pembimbing:** Marlinda Vasty Overbeek, S.Kom., M.Kom.
*   **Pembimbing Lapangan:** Heris Cahya Kusuma, S.T.

---

### **Slide 2: Latar Belakang (Background & Problems)**
*   **Kebutuhan Layanan Informasi:** Era digital menuntut instansi pemerintah untuk menyediakan layanan informasi publik yang cepat, transparan, dan mudah diakses oleh masyarakat.
*   **Kondisi *Website* Lama:** *Website* resmi UPTD Dinas Perhubungan Kota Tangerang Selatan tidak pernah mendapatkan pembaruan selama lebih dari 5 tahun, sehingga konten yang disajikan tidak relevan.
*   **Antarmuka Kurang Optimal:** *User interface* (UI) lama memiliki tampilan yang kurang optimal, tidak ramah pengguna (*user-friendly*), serta belum mendukung responsivitas untuk perangkat ponsel (*mobile*).
*   **Fragmentasi Layanan:** Instansi telah memiliki sistem digitalisasi layanan uji *KIR* daring (*online*) bernama BOOKIR (*Booking* KIR), namun sistem tersebut belum terintegrasi ke dalam *website* resmi.
*   **Modernisasi Layanan Publik:** Sesuai visi pemerintah untuk integrasi layanan digital nasional, diperlukan pembaruan sistem *website* agar lebih modern, terintegrasi, dan responsif.

---

### **Slide 3: Maksud & Tujuan Kerja Magang**
*   **Maksud Magang:**
    *   Menjembatani kesenjangan antara teori akademis di perkuliahan dengan praktik langsung di industri nyata.
    *   Mengaplikasikan pengetahuan rekayasa perangkat lunak (*software engineering*) dan pemrograman *web* (*web programming*) untuk memecahkan masalah di sektor publik.
*   **Tujuan Magang:**
    *   Merancang ulang antarmuka pengguna (UI/UX) *website* menggunakan Figma berbasis pendekatan desain berpusat pada pengguna (*User-Centered Design* / UCD) dan prinsip interaksi manusia-komputer (*Human-Computer Interaction* / HCI).
    *   Membangun ulang sistem *frontend website* menggunakan pustaka *React.js* dan *Vite*, serta *backend* menggunakan *framework Laravel* dan basis data *PostgreSQL*.
    *   Mengembangkan sistem manajemen konten (*Content Management System* / CMS) dinamis menggunakan *Filament PHP*.
    *   Menyediakan integrasi pemesanan layanan *KIR online* guna mendukung akselerasi digitalisasi pelayanan publik.

---

### **Slide 4: Profil Instansi (Company Profile)**
*   **Nama Instansi:** Unit Pelaksana Teknis Daerah (UPTD) Pengujian Kendaraan Bermotor (PKB) Dinas Perhubungan Kota Tangerang Selatan.
*   **Alamat Kantor:** Jl. Raya Puspitek No. 1, Kecamatan Setu, Kota Tangerang Selatan, Banten.
*   **Tugas Utama:** Melakukan pengujian kelaikan jalan kendaraan bermotor demi menjamin keselamatan transportasi darat.
*   **Visi Instansi:** Mewujudkan sistem transportasi daerah yang terintegrasi secara modular, berkelanjutan, dan ditopang oleh teknologi modern.
*   **Misi Terkait Teknologi:** Mengoptimalkan kualitas pelayanan kepada masyarakat dengan mengadopsi solusi teknologi informasi terapan (seperti layanan BOOKIR).

---

### **Slide 5: Kegiatan Magang - Metodologi & Arsitektur Sistem**
*   **Metodologi Proyek:** Penerapan konsep manajemen proyek *Agile* dan *Scrum* secara praktis dalam koordinasi tim.
*   **Teknologi Utama (*Tech Stack*):**
    *   *Design*: Figma (pembuatan *sitemap* dan desain *high-fidelity*).
    *   *Frontend*: *React.js*, *Vite*, dan *Tailwind CSS*.
    *   *Backend*: *Laravel* (PHP) dengan pola arsitektur *Model-View-Controller* (MVC).
    *   *Database*: *PostgreSQL*.
    *   *CMS Tool*: *Filament PHP*.

---

### **Slide 6: Kegiatan Magang - Implementasi Fitur Utama**
*   **CMS Halaman Dinamis:** 
    *   Pengembangan dasbor administratif untuk mengelola modul *content section* seperti bagian *Hero*, *Feature*, dan *Content* secara dinamis.
    *   Memungkinkan admin memperbarui materi informasi secara mandiri tanpa menyentuh kode program.
*   **CMS *Navigation Bar* Dinamis:**
    *   Memungkinkan staf operasional mengonfigurasi struktur menu utama dan submenu (*dropdown*) secara dinamis.
    *   Dilengkapi dengan pengaturan urutan menu (*order*), ikon menu, dan deskripsi tautan.
*   **WhatsApp *Floating Button*:**
    *   Penyediaan tombol melayang di pojok layar *website* untuk memudahkan pengguna terhubung langsung dengan layanan bantuan instansi.
*   **Integrasi Tautan BOOKIR:**
    *   Penyediaan akses cepat bagi warga Tangsel untuk melakukan reservasi uji *KIR online*.

---

### **Slide 7: Demo Sistem**
*   **Judul Halaman:** Demo Aplikasi *Website* Resmi & Dasbor CMS Dinamis UPTD PKB Dishub Kota Tangerang Selatan.
*   **Menu Demonstrasi:**
    *   Tampilan beranda (*landing page*) interaktif.
    *   Penyusunan menu *navbar* secara langsung melalui dasbor *Filament PHP*.
    *   Pembaruan konten bagian *Hero* dan *Feature* di sisi admin dan melihat perubahannya secara instan di sisi pengunjung.

---

### **Slide 8: Hasil Pengujian Sistem**
*   ***Blackbox Testing*:**
    *   Pengujian dilakukan pada fungsionalitas dasbor admin (fitur *login*, manajemen halaman, pengaturan *section*, dan konfigurasi *navbar*).
    *   Status pengujian: **Berhasil** pada seluruh skenario uji.
*   ***User Acceptance Testing* (UAT):**
    *   Sesi demonstrasi dan simulasi penggunaan (*hands-on*) dilakukan bersama staf instansi.
    *   Umpan balik: Sangat membantu staf operasional karena pembaruan konten harian dapat dilakukan tanpa perlu keahlian pemrograman.
*   **Pengujian Responsivitas:**
    *   Sistem diuji menggunakan *Responsive Design Mode* pada peramban dan perangkat fisik menggunakan alat bantu *Pixefy*.
    *   Hasil pengujian menunjukkan antarmuka adaptif pada resolusi:
        *   *Desktop / Monitor* (1920x1080): Layout utuh dengan navigasi horizontal.
        *   *Laptop* (1440x900): Elemen proporsional, tidak ada teks terpotong.
        *   *Tablet (iPad)* (768x1024): Grid menyesuaikan, navigasi beralih ke *hamburger menu*.
        *   *Smartphone* (394x852): Konten disusun vertikal, gambar responsif.

---

### **Slide 9: Kendala & Solusi**
*   **Kendala 1: Keterbatasan Akses Basis Data Internal**
    *   Adanya proyek sekunder dari instansi yang tidak dapat diselesaikan hingga tahap integrasi data karena keterbatasan hak akses *database* internal demi menjaga keamanan data instansi.
*   **Kendala 2: Ketidakmerataan Pembagian Tugas Proyek**
    *   Pengerjaan proyek sekunder yang terhambat tersebut tidak didistribusikan secara merata ke seluruh anggota tim magang.
*   **Solusi yang Diterapkan:**
    *   Seluruh fokus dan sumber daya tim dialihkan sepenuhnya untuk menyempurnakan proyek utama (*website* resmi dan dasbor CMS dinamis) yang didukung penuh oleh akses data lokal.
    *   Pengerjaan proyek sekunder dibatasi pada pengembangan antarmuka (*frontend*) saja sebagai hasil akhir sementara.

---

### **Slide 10: Simpulan**
*   **Modernisasi Platform:** Website UPTD PKB Dinas Perhubungan Kota Tangerang Selatan berhasil dibangun ulang dengan desain modern dan responsif menggunakan *React.js* dan *Tailwind CSS*.
*   **Kemudahan Manajemen Konten:** Implementasi CMS halaman dan navigasi dinamis berbasis *Filament PHP* mempermudah staf instansi melakukan pemutakhiran data secara mandiri.
*   **Penerapan Teori:** Kerja magang berhasil mengaplikasikan konsep rekayasa perangkat lunak dan desain interaksi ke dalam proyek nyata instansi pemerintahan.

---

### **Slide 11: Saran**
*   **Bagi Instansi:**
    *   Diharapkan memberikan akses basis data (*database*) yang memadai bagi pengembang magang dengan tetap menerapkan protokol keamanan dan privasi.
*   **Bagi Pembagian Kerja:**
    *   Menerapkan pembagian tugas proyek secara lebih merata ke seluruh anggota tim magang untuk memastikan kesempatan belajar yang setara.
*   **Bagi Mahasiswa Magang Berikutnya:**
    *   Disarankan menguasai dasar-dasar pengembangan *full-stack* (terutama *Laravel*, *React.js*, dan *PostgreSQL*) serta mampu beradaptasi cepat dengan budaya kerja birokrasi pemerintahan.

---

### **Slide 12: Penutup**
*   *Thank You* / Terima Kasih
*   Sesi Tanya Jawab (*Q&A Session*)
