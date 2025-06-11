import { useEffect, useState } from "react";

export default function HeaderB({ content }) {
  const [current, setCurrent] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const total = content.length;

  const preloadImages = () => {
    let loaded = 0;
    content.forEach((slide) => {
      const img = new Image();
      img.src = `/storage/${slide.image}`;
      img.onload = () => {
        loaded++;
        if (loaded === content.length) setImagesLoaded(true);
      };
    });
  };

  const nextSlide = () => setCurrent((prev) => (prev + 1) % total);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    preloadImages();
  }, []);

  useEffect(() => {
    if (!imagesLoaded) return;
    const interval = setInterval(nextSlide, 10000);
    return () => clearInterval(interval);
  }, [imagesLoaded]);

  if (!imagesLoaded) return null;
  if (content.length === 0) return null;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {content.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out will-change-opacity ${
            index === current ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          style={{
            backgroundImage: `url(/storage/${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-60" />
          <div className="relative z-10 flex h-full items-center justify-center text-white text-center px-4">
            <div className="max-w-2xl">
              <p className="text-sm mb-2">{slide.subtitle}</p>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">{slide.title}</h1>
              <p className="text-lg mb-6">{slide.description}</p>
              <a
                href={slide.buttonUrl}
                className="bg-white text-black font-semibold px-6 py-3 rounded hover:bg-gray-200 transition"
              >
                {slide.buttonText}
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white text-2xl z-20"
      >
        ❮
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white text-2xl z-20"
      >
        ❯
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {content.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full ${
              current === index ? "bg-white" : "bg-gray-500"
            }`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}