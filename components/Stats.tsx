"use client";

import CountUp from "react-countup";

export default function Stats() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-24">
            <div className="grid md:grid-cols-4 gap-6">

                <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
                    <h3 className="text-4xl font-bold text-blue-400">
                        <CountUp end={10} duration={3} />+
                    </h3>
                    <p className="text-gray-400 mt-2">Projects Completed</p>
                </div>

                <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
                    <h3 className="text-4xl font-bold text-purple-400">
                        <CountUp end={100} duration={3} />%
                    </h3>
                    <p className="text-gray-400 mt-2">Client Satisfaction</p>
                </div>

                <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
                    <h3 className="text-4xl font-bold text-green-400">
                        24/7
                    </h3>
                    <p className="text-gray-400 mt-2">Support Available</p>
                </div>

                <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center">
                    <h3 className="text-4xl font-bold text-pink-400">
                        <CountUp end={8} duration={3} />+
                    </h3>
                    <p className="text-gray-400 mt-2">Premium Services</p>
                </div>

            </div>
        </section>
    );
}