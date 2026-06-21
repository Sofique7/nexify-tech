export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50">
            <div className="max-w-7xl mx-auto px-6 py-5">

                <div className="flex justify-between items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-4 shadow-lg shadow-blue-500/10">

                    <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        Nexify Tech
                    </h1>

                    <div className="hidden md:flex items-center gap-8 text-gray-300">

                        <a
                            href="#home"
                            className="hover:text-blue-400 transition-all duration-300"
                        >
                            Home
                        </a>

                        <a
                            href="#services"
                            className="hover:text-blue-400 transition-all duration-300"
                        >
                            Services
                        </a>

                        <a
                            href="#portfolio"
                            className="hover:text-blue-400 transition-all duration-300"
                        >
                            Portfolio
                        </a>

                        <a
                            href="#contact"
                            className="hover:text-blue-400 transition-all duration-300"
                        >
                            Contact
                        </a>

                        <a
                            href="#contact"
                            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition-all duration-300"
                        >
                            Get Started
                        </a>

                    </div>

                </div>

            </div>
        </nav>
    );
}