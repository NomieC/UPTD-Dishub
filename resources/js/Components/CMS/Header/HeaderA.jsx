export default function HeaderA({ content }) {
    return (
      <section className="relative bg-gray-900 h-screen">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${content.backgroundImage})` }}
        >
          <div className="absolute inset-0 bg-black/70" />
        </div>
  
        {/* Content */}
        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center text-white sm:px-12">
          <div className="max-w-3xl">
            {/* Small Top Text */}
            {content.topText && (
              <p className="mb-4 text-sm font-semibold tracking-wide text-gray-300">
                {content.topText}{" "}
                {content.topLink && (
                  <a href={content.topLink} className="underline hover:text-white">
                    Read more →
                  </a>
                )}
              </p>
            )}
  
            {/* Heading */}
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {content.title}
            </h1>
  
            {/* Subtitle */}
            <p className="mt-4 text-lg text-gray-300">
              {content.subtitle}
            </p>
  
            {/* CTA Buttons */}
            <div className="mt-8 flex justify-center gap-x-6">
              <a
                href={content.primaryButtonUrl}
                className="rounded-md bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
              >
                {content.primaryButtonText}
              </a>
              <a
                href={content.secondaryButtonUrl}
                className="text-sm font-semibold leading-6 text-white hover:underline"
              >
                {content.secondaryButtonText} →
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }