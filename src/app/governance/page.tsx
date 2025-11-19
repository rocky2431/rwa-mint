"use client"

import { Navbar } from "@/components/Navbar"
import { motion } from "framer-motion"

export default function GovernancePage() {
    return (
        <main className="min-h-screen bg-[var(--color-stone-50)] selection:bg-[var(--color-primary)] selection:text-white overflow-hidden relative flex flex-col">
            <Navbar />

            {/* Background Grain */}
            <div className="fixed inset-0 pointer-events-none opacity-30 z-0"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E")` }}
            />

            <div className="relative z-10 flex-grow flex flex-col items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, filter: "blur(12px)", y: 10 }}
                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="relative"
                >
                    <h1 className="text-5xl md:text-7xl font-bold text-[var(--color-stone-800)] tracking-tight relative overflow-hidden py-4">
                        <span className="relative z-10">Coming Soon</span>

                        {/* Subtle Shimmer Effect */}
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: "200%" }}
                            transition={{
                                repeat: Infinity,
                                duration: 3,
                                ease: "linear",
                                repeatDelay: 1
                            }}
                            className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/40 to-transparent w-full h-full pointer-events-none mix-blend-overlay"
                        />
                    </h1>

                    {/* Reflection/Glow underneath */}
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-[var(--color-primary)]/20 blur-xl rounded-full opacity-50" />
                </motion.div>
            </div>
        </main>
    )
}
