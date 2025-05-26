import React from 'react';
import SectionItem from './Components/SectionItem';
import Navbar from '@/Components/Navbar/Navbar';
import Footer from '@/Components/Footer/CallFooter';

const SejarahPage = () => {
  const sejarahData = [
    {
      judul: 'Sejarah Dinas Perhubungan Tangerang Selatan',
      konten: `Dinas Perhubungan Tangerang Selatan memiliki sejarah yang panjang dalam pengelolaan transportasi di wilayah Tangerang Selatan. Sejak didirikan, Dinas ini telah mengalami berbagai transformasi untuk menyesuaikan dengan perkembangan zaman dan kebutuhan masyarakat.

Awalnya, pengelolaan transportasi di Tangerang Selatan dilakukan oleh instansi yang berfokus pada infrastruktur dasar seperti jalan dan jembatan. Namun, seiring meningkatnya kebutuhan transportasi yang lebih kompleks, dibentuklah instansi khusus yang menangani berbagai aspek transportasi darat, laut, dan udara. Dinas Perhubungan Tangerang Selatan mulai beroperasi sebagai lembaga resmi pada pertengahan abad ke-20, setelah kemerdekaan Indonesia, dengan tujuan utama mengembangkan sistem transportasi yang terintegrasi dan mendukung pembangunan daerah.

Pada masa awal berdirinya, Dinas Perhubungan Tangerang Selatan fokus pada pembangunan infrastruktur jalan dan pengelolaan angkutan darat untuk meningkatkan konektivitas antar daerah. Setelah itu, perhatian mulai bergeser ke pengembangan transportasi laut dan udara, mengingat posisi Tangerang Selatan yang strategis sebagai pintu gerbang barat Indonesia.

Selama bertahun-tahun, Dinas Perhubungan Tangerang Selatan telah melalui berbagai tantangan, termasuk konflik sosial dan bencana alam seperti tsunami 2004, yang mempengaruhi infrastruktur transportasi di wilayah ini. Pasca bencana, Dinas ini memainkan peran penting dalam rehabilitasi dan rekonstruksi transportasi, bekerja sama dengan berbagai pihak untuk membangun kembali infrastruktur yang rusak.

Dengan perkembangan teknologi, Dinas Perhubungan Tangerang Selatan terus berinovasi dalam meningkatkan pelayanan publik, seperti penerapan sistem transportasi berbasis digital untuk mempermudah akses informasi dan layanan kepada masyarakat. Saat ini, Dinas Perhubungan Tangerang Selatan berkomitmen untuk mewujudkan sistem transportasi yang modern, aman, dan berkelanjutan, sesuai dengan visi Tangerang Selatan sebagai wilayah yang maju dan terhubung dengan baik.
Dinas Perhubungan Tangerang Selatan memiliki sejarah yang panjang dalam pengelolaan transportasi di wilayah Tangerang Selatan. Sejak didirikan, Dinas ini telah mengalami berbagai transformasi untuk menyesuaikan dengan perkembangan zaman dan kebutuhan masyarakat.

Awalnya, pengelolaan transportasi di Tangerang Selatan dilakukan oleh instansi yang berfokus pada infrastruktur dasar seperti jalan dan jembatan. Namun, seiring meningkatnya kebutuhan transportasi yang lebih kompleks, dibentuklah instansi khusus yang menangani berbagai aspek transportasi darat, laut, dan udara. Dinas Perhubungan Tangerang Selatan mulai beroperasi sebagai lembaga resmi pada pertengahan abad ke-20, setelah kemerdekaan Indonesia, dengan tujuan utama mengembangkan sistem transportasi yang terintegrasi dan mendukung pembangunan daerah.

Pada masa awal berdirinya, Dinas Perhubungan Tangerang Selatan fokus pada pembangunan infrastruktur jalan dan pengelolaan angkutan darat untuk meningkatkan konektivitas antar daerah. Setelah itu, perhatian mulai bergeser ke pengembangan transportasi laut dan udara, mengingat posisi Tangerang Selatan yang strategis sebagai pintu gerbang barat Indonesia.

Selama bertahun-tahun, Dinas Perhubungan Tangerang Selatan telah melalui berbagai tantangan, termasuk konflik sosial dan bencana alam seperti tsunami 2004, yang mempengaruhi infrastruktur transportasi di wilayah ini. Pasca bencana, Dinas ini memainkan peran penting dalam rehabilitasi dan rekonstruksi transportasi, bekerja sama dengan berbagai pihak untuk membangun kembali infrastruktur yang rusak.

Dengan perkembangan teknologi, Dinas Perhubungan Tangerang Selatan terus berinovasi dalam meningkatkan pelayanan publik, seperti penerapan sistem transportasi berbasis digital untuk mempermudah akses informasi dan layanan kepada masyarakat. Saat ini, Dinas Perhubungan Tangerang Selatan berkomitmen untuk mewujudkan sistem transportasi yang modern, aman, dan berkelanjutan, sesuai dengan visi Tangerang Selatan sebagai wilayah yang maju dan terhubung dengan baik.`
    }
  ];

  const imagePath = "/images/sejarah photo.png";

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Navbar />

      <div className="relative flex-1 flex flex-col pb-16 sm:pb-20 md:pb-24">

        <div
          className="w-full"
          style={{
            height: '70vh',
            position: 'absolute',
            top: '0',
            left: '0',
            zIndex: 1,
          }}
        >
          <img
            src={imagePath}
            alt="Latar Belakang Sejarah"
            className="w-full h-full object-cover"
          />
        </div>

        <main
          className="relative flex-1 px-4 sm:px-6 lg:px-8 flex flex-col"
          style={{
            marginTop: '45vh',
            zIndex: 10,
          }}
        >
          <div
            className="bg-[#003366]/95 text-white rounded-3xl max-w-5xl w-full mx-auto px-6 sm:px-10 py-10 shadow-xl backdrop-blur-md overflow-y-scroll scrollbar-hide"
            style={{
              maxHeight: '60vh',
            }}
          >
            {sejarahData.map((item, index) => (
              <SectionItem key={index} title={item.judul} content={item.konten} />
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default SejarahPage;