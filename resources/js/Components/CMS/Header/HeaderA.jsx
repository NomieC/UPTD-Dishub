export default function HeaderA({ content }) {
    return (
      <section className="relative bg-gray-900">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${content.backgroundImage})` }}
        >
          <div className="absolute inset-0 bg-black/70" />
        </div>
  
        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center text-white sm:px-12 lg:px-16">
          {/* Small Top Text */}
          {content.topText && (
            <p className="mb-6 text-sm font-semibold tracking-wide text-gray-300">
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
          <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto">
            {content.subtitle}
          </p>
  
          {/* CTA Buttons */}
          <div className="mt-10 flex justify-center gap-x-6">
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
      </section>
    );
  }