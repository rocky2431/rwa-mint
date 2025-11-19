"use client"

import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { MintCard } from "@/components/MintCard"
import { motion } from "framer-motion"
import { AnimatedNumber } from "@/components/ui/AnimatedNumber"

export default function MintPage() {
    return (
        <main className="min-h-screen bg-background selection:bg-[var(--color-primary)] selection:text-white">
            <Navbar />

            <div className="relative pt-24 lg:pt-32 pb-20 overflow-hidden">
                {/* Background Elements */}
                <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                    <motion.div
                        animate={{ y: [0, -20, 0], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[var(--color-stone-100)] rounded-full blur-[120px]"
                    />
                    <motion.div
                        animate={{ y: [0, 20, 0], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[var(--color-stone-100)] rounded-full blur-[100px]"
                    />
                </div>

                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Column: Text Content */}
                        <div className="text-center lg:text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-stone-100)] border border-[var(--color-stone-200)] text-[var(--color-primary)] text-sm font-medium mb-6"
                            >
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-primary)] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-primary)]"></span>
                                </span>
                                Institutional Grade RWA
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.1 }}
                                className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight text-[var(--color-stone-800)]"
                            >
                                The Future of <br />
                                <span className="text-[var(--color-primary)]">Real World Assets</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-xl text-[var(--color-stone-500)] mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                            >
                                Access US Treasury yields on-chain. Secure, transparent, and designed for the modern investor.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
                            >
                                <div className="flex -space-x-4">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-[var(--color-stone-200)] flex items-center justify-center text-xs font-bold text-[var(--color-stone-500)]">
                                            U{i}
                                        </div>
                                    ))}
                                </div>
                                <div className="text-sm text-[var(--color-stone-500)]">
                                    <span className="font-bold text-[var(--color-stone-800)]">2,000+</span> investors trusted
                                </div>
                            </motion.div>

                            {/* Stats Grid */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="grid grid-cols-3 gap-4 border-t border-[var(--color-stone-200)] pt-8"
                            >
                                <div>
                                    <div className="text-3xl font-bold text-[var(--color-stone-800)]">
                                        <AnimatedNumber value={500} prefix="$" suffix="M+" />
                                    </div>
                                    <div className="text-sm text-[var(--color-stone-500)]">TVL</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-[var(--color-stone-800)]">
                                        <AnimatedNumber value={5.2} suffix="%" decimals={1} />
                                    </div>
                                    <div className="text-sm text-[var(--color-stone-500)]">APY</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-[var(--color-stone-800)]">0</div>
                                    <div className="text-sm text-[var(--color-stone-500)]">Defaults</div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Column: Mint Card */}
                        <div className="relative flex items-center justify-center lg:justify-end">
                            <div className="absolute inset-0 bg-[var(--color-stone-100)] rounded-full blur-3xl -z-10 opacity-50" />
                            <MintCard />
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
