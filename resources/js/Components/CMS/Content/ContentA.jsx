export default function ContentA({ content }) {
    const { heading, subheading, features } = content;

    return (
        <div className="bg-gray-100 py-24 sm:py-32">
            <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
                <h2 className="text-center text-base font-semibold text-indigo-600">
                    {subheading}
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-center text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl">
                    {heading}
                </p>

                <div className="mt-10 grid gap-6 sm:mt-16 lg:grid-cols-3 auto-rows-fr">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`relative overflow-hidden shadow-md ring-1 ring-black/10 rounded-2xl ${
                                index === 0 ? "lg:col-span-2 overflow-hidden lg:row-span-2 shadow-none ring-0" : ""
                            }`}
                        >
                            <div className="relative h-full w-full aspect-[16/9] overflow-hidden">
                                <img
                                      src={`/storage/${feature.image}`}
                                    alt={feature.title}
                                    className="w-full h-full object-cover rounded-2xl"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 flex flex-col justify-end rounded-2xl">
                                    <p className="text-white text-lg font-semibold">
                                        {feature.title}
                                    </p>
                                    <p className="mt-1 text-sm text-gray-200">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
