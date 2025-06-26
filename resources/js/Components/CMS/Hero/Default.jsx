export default function HeroDefault({ content }) {
    if (!content || !Array.isArray(content) || content.length === 0)
        return null;
    const array = content[0];

    console.log("HeroDefault content:", content);
    return (
        <div className="bg-gray-100 h-screen z-[-1] overflow-hidden">
            <div className="relative h-full isolate px-6 pt-14 lg:px-8">
                {/* Gradient background atas */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-28 -z-10 transform-gpu overflow-hidden blur-2xl sm:-top-48"
                >
                    <div
                        style={{
                            clipPath:
                                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                        }}
                        className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[40deg] bg-gradient-to-tr from-purple-400 to-indigo-400 opacity-40 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
                    />
                </div>

                {/* Konten utama */}
                <div className="relative lg:h-full w-full mx-auto max-w-3xl py-72 lg:py-56 flex flex-row items-center justify-center text-center">
                    {/* Text */}
                    <div className="z-10 absolute text-center">
                        <h1 className="text-5xl font-semibold tracking-tight text-gray-900 sm:text-7xl">
                            {array.title}
                        </h1>
                        <p className="mt-8 text-lg font-medium text-gray-500 sm:text-xl">
                            {array.subtitle}
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <a
                                href={array.buttonUrl}
                                className="rounded-xl bg-indigo-600 px-3.5 py-2.5 text-md font-semibold text-white shadow hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
                            >
                                {array.buttonText}
                            </a>
                        </div>
                    </div>

                    {/* Gambar hardcoded */}
                    <img
                        src="/images/walid.png"
                        alt="Walikota"
                        className="absolute lg:bottom-0 bottom-[-40%] md:bottom-[-70%] right-[50%] md:right-[55%] lg:right-[85%] w-[245px] md:w-[400px] lg:w-[450px]"
                    />
                    <img
                        src="/images/wakilwalid.png"
                        alt="Wakil Walikota"
                        className="absolute lg:bottom-0 bottom-[-40%] md:bottom-[-70%] left-[50%] md:left-[50%] lg:left-[80%] w-[275px] md:w-[450px] lg:w-[500px]"
                    />
                </div>

                {/* Gradient bawah */}
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[calc(100%-20rem)] -z-10 transform-gpu overflow-hidden blur-2xl sm:top-[calc(100%-36rem)]"
                >
                    <div
                        style={{
                            clipPath:
                                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                        }}
                        className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-purple-400 to-indigo-400 opacity-40 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
                    />
                </div>
            </div>
        </div>
    );
}
