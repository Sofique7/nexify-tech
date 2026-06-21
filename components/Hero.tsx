"use client";

export default function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative"
        >
            {/* Hero Glow */}
            <div className="absolute w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />

            <h1 className="text-7xl md:text-9xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                NEXIFY TECH
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl">
                Building Websites, Mobile Apps, AI Solutions,
                Cloud Services & Digital Marketing.
            </p>

            <button
                onClick={() =>
                    document
                        .getElementById("portfolio")
                        ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition duration-300 shadow-lg shadow-blue-500/30"
            >
                View Portfolio
            </button>
        </section>
    );
}