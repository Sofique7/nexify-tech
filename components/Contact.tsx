export default function Contact() {
    return (
        <section
            id="contact"
            className="max-w-7xl mx-auto px-6 py-24"
        >
            <h2 className="text-5xl font-bold text-center mb-16">
                Contact Us
            </h2>

            <div className="grid md:grid-cols-2 gap-10">

                {/* Contact Info */}
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-blue-500/50 transition-all duration-500">

                    <h3 className="text-3xl font-bold mb-6">
                        Let's Build Something Amazing 🚀
                    </h3>

                    <p className="text-gray-400 mb-8">
                        Have a project in mind? Contact Nexify Tech and let's turn your idea into reality.
                    </p>

                    <div className="space-y-5 text-lg">

                        <p>📧 contact@nexifytech.com</p>

                        <p>📱 +91 7896042792</p>

                        <p>📍 Assam, India</p>

                        <p>💻 GitHub: github.com/sofiqulislam</p>

                        <p>🔗 LinkedIn: linkedin.com/in/sofiqulislam</p>

                        <p>💬 WhatsApp: +91 7896042792</p>

                    </div>

                </div>

                {/* Contact Form */}
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-500">

                    <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full p-4 mb-4 rounded-xl bg-black border border-white/10 focus:border-blue-500 outline-none"
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full p-4 mb-4 rounded-xl bg-black border border-white/10 focus:border-blue-500 outline-none"
                    />

                    <textarea
                        placeholder="Tell us about your project"
                        className="w-full h-40 p-4 rounded-xl bg-black border border-white/10 focus:border-blue-500 outline-none"
                    />

                    <button
                        className="mt-6 w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition-all duration-300 font-semibold"
                    >
                        Send Message 🚀
                    </button>

                </div>

            </div>
        </section>
    );

}