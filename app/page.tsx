import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Stats from "@/components/Stats";
import ParticlesBackground from "@/components/ParticlesBackground";
import About from "@/components/Abouts";
import Testimonials from "@/components/Testimonials";
import Founder from "@/components/Founder";
import WhatsAppButton from "@/components/WhatsAppButton";
export default function Home() {
    return (
        <>
            <Navbar />

            <main className="relative min-h-screen bg-black text-white overflow-hidden">



                {/* Premium Background Glow */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-500/20 blur-[220px] rounded-full" />

                <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-purple-500/20 blur-[180px] rounded-full" />

                <div className="absolute top-1/2 left-20 w-[400px] h-[400px] bg-pink-500/10 blur-[160px] rounded-full" />

                {/* Hero Section */}
                <Hero />
                <ParticlesBackground />
                <About />
                <Testimonials />
                <Founder />

                {/* Services Section */}
                <section
                    id="services"
                    className="max-w-7xl mx-auto px-6 py-24"
                >
                    <h2 className="text-5xl font-bold text-center mb-16">
                        Our Services
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            "Website Development",
                            "Bug Fixing",
                            "Web Applications",
                            "Mobile Apps",
                            "UI/UX Design",
                            "AI Solutions",
                            "Cloud Services",
                            "Digital Marketing",
                        ].map((service) => (
                            <div
                                key={service}
                                className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl hover:scale-110 hover:-translate-y-3 hover:border-blue-500/50 transition-all duration-500 cursor-pointer shadow-lg shadow-blue-500/10"
                            >
                                <h3 className="text-xl font-bold mb-3">
                                    {service}
                                </h3>

                                <p className="text-gray-400">
                                    Professional solutions tailored for modern businesses.
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Portfolio Section */}
                <section
                    id="portfolio"
                    className="max-w-7xl mx-auto px-6 py-24"
                >
                    <h2 className="text-5xl font-bold text-center mb-16">
                        Our Portfolio
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">

                        {/* Project 1 */}
                        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden hover:scale-105 hover:-translate-y-3 hover:shadow-[0_0_50px_rgba(59,130,246,0.5)] transition-all duration-500 cursor-pointer">
                            <div className="h-56 flex items-center justify-center bg-white/5">
                                <img
                                    src="/projects/erp.jpeg"
                                    alt="ERP Project"
                                    className="w-full h-56 object-cover"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-2xl font-bold mb-3">
                                    School ERP System
                                </h3>

                                <p className="text-gray-400">
                                    Complete school management solution with attendance,
                                    fees, exams and result management.
                                </p>
                            </div>
                        </div>

                        {/* Project 2 */}
                        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden hover:scale-105 hover:-translate-y-3 hover:shadow-[0_0_50px_rgba(168,85,247,0.5)] transition-all duration-500 cursor-pointer">
                            <div className="h-56 flex items-center justify-center bg-white/5">
                                <img
                                    src="/projects/chatbot.jpeg"
                                    alt="AI Chatbot"
                                    className="w-full h-56 object-cover"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-2xl font-bold mb-3">
                                    AI Chatbot
                                </h3>

                                <p className="text-gray-400">
                                    AI-powered customer support, automation and intelligent responses.
                                </p>
                            </div>
                        </div>

                        {/* Project 3 */}
                        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden hover:scale-105 hover:-translate-y-3 hover:shadow-[0_0_50px_rgba(236,72,153,0.5)] transition-all duration-500 cursor-pointer">
                            <div className="h-56 flex items-center justify-center bg-white/5">
                                <img
                                    src="/projects/website.jpeg"
                                    alt="Business Website"
                                    className="w-full h-56 object-cover"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-2xl font-bold mb-3">
                                    Business Website
                                </h3>

                                <p className="text-gray-400">
                                    Modern responsive websites with premium UI and high performance.
                                </p>
                            </div>
                        </div>

                    </div>
                </section>

                {/* Stats Section */}
                <Stats />

                {/* Contact Section */}
                <Contact />

                {/* Footer */}
                <Footer />
                <WhatsAppButton />

            </main>
        </>
    );
}