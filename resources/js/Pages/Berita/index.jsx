import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Card, CardHeader } from "@heroui/react";

const posts = [
  {
    title: "Pemkot Tangsel Tingkatkan Kinerja Armada",
    img: "/images/gambar1.jpg",
    desc:
      "Pemerintah Kota Tangerang Selatan (Tangsel) melalui Dinas Perhubungan (Dishub) terus meningkatkan pelayanan transportasi...",
  },
  {
    title: "Jamin Akurasi Hasil, Alat Uji KIR Ditera",
    img: "/images/gambar2.jpg",
    desc:
      "Tim Kalibrasi dari Balai Pengelola Transportasi Darat (BPTD) Wilayah 8 Provinsi Banten melakukan tera ulang alat uji KIR...",
  },
  {
    title: "Dishub Pastikan Keamanan Bus Pariwisata",
    img: "/images/gambar3.jpg",
    desc:
      "Guna memastikan kelayakan bus pariwisata, Dishub melakukan inspeksi ke berbagai perusahaan otobus...",
  },
];

const bannerImages = [
  {
    src: "/images/ppid.png",
    title: "Transportasi Aman dan Nyaman",
  },
  {
    src: "/images/bagan-segede-gede-anjing-1.png",
    title: "Inovasi Pelayanan Publik Tangsel",
  },
  {
    src: "/images/gambar1.jpg",
    title: "Kegiatan Dishub Hari Ini",
  },
];

const videoIds = [
  "jv06ntL7Zu0", // highlight
  "qew27BNl7io",
  "xhc1a9Uo4Z0",
  "tLUaH6DFIxY",
  "M7FIvfx5J10",
  "1q5D7UZD7RQ",
  "HgzGwKwLmgM",
  "fLexgOxsZu0",
];

export default function BeritaCarouselPage() {
  const swiperRef = useRef();
  const highlightVideoId = videoIds[0];
  const otherVideoIds = videoIds.slice(1);

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="text-center py-8">
        <img src="/images/logo.png" className="mx-auto w-16" alt="Logo" />
        <h1 className="text-4xl font-serif tracking-[0.5em] text-gray-700">BERITA</h1>
      </div>

      {/* Banner Carousel */}
      <div className="max-w-screen-2xl mx-auto px-4 mb-10">
        <Swiper
          modules={[Navigation, Pagination, A11y, Autoplay]}
          spaceBetween={30}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          className="rounded-lg overflow-hidden"
        >
          {bannerImages.map((banner, i) => (
            <SwiperSlide key={i}>
              <div className="relative">
                <img src={banner.src} className="w-full h-64 md:h-[500px] object-cover" />
                <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-black via-black/60 to-transparent flex items-end px-6 pb-6">
                  <h2 className="text-white text-2xl md:text-4xl font-bold">{banner.title}</h2>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Carousel Berita */}
      <div className="max-w-screen-2xl mx-auto px-4">
        <Swiper
          modules={[Navigation, Pagination, A11y]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {posts.map((post, index) => (
            <SwiperSlide key={index}>
              <Card className="h-full shadow-md rounded-2xl overflow-hidden">
                <CardHeader className="p-0">
                  <img src={post.img} className="h-48 md:h-64 w-full object-cover" />
                </CardHeader>
                <div className="p-4">
                  <p className="text-md font-bold text-gray-800 line-clamp-1">{post.title}</p>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-2">{post.desc}</p>
                </div>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Video Section */}
      <div className="max-w-screen-2xl mx-auto px-4 mt-16 pb-20">
        <h2 className="text-center text-2xl font-bold text-gray-700 mb-8">Video Terkait</h2>
        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Highlight Video */}
          <div className="w-full">
            <div className="rounded-xl overflow-hidden shadow-xl aspect-video">
              <iframe
                className="w-full h-full rounded-xl"
                src={`https://www.youtube.com/embed/${highlightVideoId}`}
                title="Video Highlight Dishub Tangsel"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="mt-3">
              <h3 className="text-lg font-bold text-gray-800 line-clamp-2">
                Tangsel Transport Update Terbaru
              </h3>
              <p className="text-xs text-gray-600 line-clamp-2 mt-1">
                Video terbaru dari Dishub Tangsel tentang update transportasi.
              </p>
            </div>
          </div>

          {/* Video Cards Slider */}
          <div className="w-full relative">
            <div className="flex justify-end gap-2 mb-4">
              <button
                onClick={() => swiperRef.current.swiper.slidePrev()}
                className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600"
              >
                ◀
              </button>
              <button
                onClick={() => swiperRef.current.swiper.slideNext()}
                className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600"
              >
                ▶
              </button>
            </div>
            <Swiper
              ref={swiperRef}
              modules={[Navigation, Pagination, A11y]}
              spaceBetween={20}
              slidesPerView={2}
              breakpoints={{
                640: { slidesPerView: 2 },
                768: { slidesPerView: 2 },
              }}
              className="rounded-xl"
            >
              {otherVideoIds.map((vid, index) => (
                <SwiperSlide key={index}>
                  <div className="bg-gray-100 rounded-lg shadow-md overflow-hidden w-full">
                    <a
                      href={`https://www.youtube.com/watch?v=${vid}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block"
                    >
                      <img
                        src={`https://img.youtube.com/vi/${vid}/hqdefault.jpg`}
                        alt="Video preview"
                        className="w-full h-[200px] object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-black/60 rounded-full p-2">
                          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </a>
                    <div className="p-3">
                      <h4 className="font-semibold text-sm text-gray-800 line-clamp-2">
                        Simulasi Transportasi Publik #{index + 1}
                      </h4>
                      <p className="text-xs text-gray-600 line-clamp-2 mt-1">
                        Highlight kegiatan simulasi Dishub Tangsel #{index + 1}.
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}
