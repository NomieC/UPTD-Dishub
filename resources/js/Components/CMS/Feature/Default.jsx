export default function FeatureDefault({ content }) {
    if (!content || !Array.isArray(content) || content.length === 0)
        return null;

    const {
        heading,
        subheading,
        features = [],
        buttonText,
        buttonUrl,
    } = content[0];

    return (
        <div className="bg-gray-100 pb-24">
            <div className="relative isolate mx-auto max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8">
                {/* Subheading */}
                <motion.h2
                    variants={fadeIn("up", "tween", 0.2, 1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="text-center text-sm sm:text-base font-semibold text-indigo-600"
                >
                    {subheading}
                </motion.h2>

                {/* Heading */}
                <motion.p
                    variants={fadeIn("up", "tween", 0.2, 1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="mx-auto mt-2 max-w-xl text-center text-3xl sm:text-5xl font-bold tracking-tight text-gray-950"
                >
                    {heading}
                </motion.p>

                {/* Card Container */}
                <motion.div
                    variants={fadeIn("up", "tween", 0.2, 1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="w-full my-10 bg-white/30 backdrop-blur-3xl border border-white/40 rounded-lg shadow-lg relative z-[1]"
                >
                    <div className="flex items-center p-2.5">
                        {["#ff605c", "#ffbd44", "#00ca4e"].map((color, i) => (
                            <div key={i} className="px-1">
                                <span
                                    className="inline-block w-2.5 h-2.5 rounded-full"
                                    style={{ backgroundColor: color }}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="p-4 sm:p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {features.map((item, idx) => (
                                <CardBooking
                                    key={idx}
                                    title={item.title}
                                    content={item.description}
                                />
                            ))}
                        </div>

                        {/* CTA Button */}
                        {buttonText && buttonUrl && (
                            <div className="mt-8 text-center">
                                <a
                                    href={buttonUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block relative px-6 py-3 font-semibold text-white rounded-full bg-[#0C4474] shadow-lg hover:shadow-[0_0_25px_5px_rgba(37,99,235,0.6)] transition-all duration-300 before:absolute before:inset-0 before:rounded-full before:bg-blue-600/30 before:blur-xl before:opacity-60 before:animate-pulse"
                                >
                                    {buttonText}
                                </a>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Background blur */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-38rem)]"
                >
                    <div
                        style={{
                            clipPath:
                                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                        }}
                        className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-purple-400 to-indigo-400 opacity-75 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
                    />
                </div>
            </div>
        </div>
    );
}
