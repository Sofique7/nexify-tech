"use client";

export default function ParticlesBackground() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            {Array.from({ length: 80 }).map((_, i) => (
                <div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-400 rounded-full animate-pulse"
                    style={{
                        left: `${(i * 13) % 100}%`,
                        top: `${(i * 17) % 100}%`,
                    }}
                />
            ))}
        </div>
    );
}