export default function Founder() {
    return (
        <section className="max-w-6xl mx-auto px-6 py-24 text-center">
            <h2 className="text-5xl font-bold mb-12">
                Founder
            </h2>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 hover:border-blue-500/50 transition-all duration-500">

                <img
                    src="/founder.jpeg"
                    alt="Sofiqul Islam"
                    className="w-40 h-40 rounded-full mx-auto mb-6 object-cover border-4 border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.5)]"
                />

                <h3 className="text-4xl font-bold mb-4">
                    Sofiqul Islam
                </h3>

                <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                    B.Tech CSE Student, Web Developer, AI Enthusiast and
                    Founder of Nexify Tech. Passionate about building modern
                    websites, AI solutions and innovative digital products.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    <a
                        href="https://github.com/Sofique7"
                        target="_blank"
                        className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/sofiqul-islam-00527228b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                        target="_blank"
                        className="px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 transition"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="https://my-portfolio-weld-six-59.vercel.app"
                        className="px-6 py-3 rounded-xl bg-pink-500 hover:bg-pink-600 transition"
                    >
                        View Portfolio
                    </a>
                </div>

            </div>
        </section>
    );
}