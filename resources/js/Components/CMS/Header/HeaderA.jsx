export default function HeaderA({ content }) {
  if (!content || !Array.isArray(content) || content.length === 0) return null;

  const slide = content[0]; // Ambil hanya satu slide (seperti hero statis)

  return (
    <section className="relative bg-gray-900 h-screen">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(/storage/${slide.image})` }}
      >
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center text-white sm:px-12">
        <div className="max-w-3xl">
          {/* Small Top Text */}
          {slide.topText && (
            <p className="mb-4 text-sm font-semibold tracking-wide text-gray-300">
              {slide.topText}{" "}
              {slide.topLink && (
                <a href={slide.topLink} className="underline hover:text-white">
                  Read more →
                </a>
              )}
            </p>
          )}

          {/* Heading */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {slide.title}
          </h1>

          {/* Subtitle */}
          <p className="mt-4 text-lg text-gray-300">{slide.subtitle}</p>

          {/* CTA Buttons */}
          <div className="mt-8 flex justify-center gap-x-6">
            <a
              href={slide.buttonUrl}
              className="rounded-md bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              {slide.buttonText}
            </a>
            {slide.secondaryButtonText && (
              <a
                href={slide.secondaryButtonUrl}
                className="text-sm font-semibold leading-6 text-white hover:underline"
              >
                {slide.secondaryButtonText} →
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}