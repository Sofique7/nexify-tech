export default function Testimonials() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-24">
            <h2 className="text-5xl font-bold text-center mb-16">
                Client Reviews
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

                <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:scale-105 hover:-translate-y-2 hover:border-blue-500/50 transition-all duration-500">
                    <p className="text-yellow-400 mb-4">⭐⭐⭐⭐⭐</p>
                    <p className="text-gray-300">
                        Excellent website delivered on time with premium quality.
                    </p>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:scale-105 hover:-translate-y-2 hover:border-blue-500/50 transition-all duration-500">
                    <p className="text-yellow-400 mb-4">⭐⭐⭐⭐⭐</p>
                    <p className="text-gray-300">
                        Professional team and amazing support throughout the project.
                    </p>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:scale-105 hover:-translate-y-2 hover:border-blue-500/50 transition-all duration-500">
                    <p className="text-yellow-400 mb-4">⭐⭐⭐⭐⭐</p>
                    <p className="text-gray-300">
                        Highly recommended for web development and AI solutions.
                    </p>
                </div>

            </div>
        </section>
    );
}