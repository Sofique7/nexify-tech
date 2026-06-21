export default function Footer() {
    return (
        <footer className="border-t border-white/10 mt-20">

            <div className="max-w-7xl mx-auto px-6 py-12">

                <div className="flex flex-col md:flex-row justify-between items-center gap-6">

                    <div>
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                            Nexify Tech
                        </h2>

                        <p className="text-gray-400 mt-2">
                            Building Websites, Apps & AI Solutions
                        </p>
                    </div>

                    <div className="flex gap-6 text-gray-400">
                        <a href="#">GitHub</a>
                        <a href="#">LinkedIn</a>
                        <a href="#">WhatsApp</a>
                    </div>

                </div>

                <div className="border-t border-white/10 mt-8 pt-6 text-center text-gray-500">
                    ©️ 2026 Nexify Tech. All Rights Reserved.
                </div>

            </div>

        </footer>
    );
}