"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, ShieldCheck, Globe, Zap } from "lucide-react"
import { motion } from "framer-motion"
import { AnimatedNumber } from "@/components/ui/AnimatedNumber"

export function Hero() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    }

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
    }

    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Elements - Subtle Stone Texture/Feel */}
            <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none opacity-30">
                <motion.div
                    animate={{ y: [0, -20, 0], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-[var(--color-stone-200)] rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{ y: [0, 20, 0], opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-[var(--color-stone-200)] rounded-full blur-[80px]"
                />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="max-w-4xl mx-auto text-center"
                >
                    <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-stone-100)] border border-[var(--color-stone-200)] text-[var(--color-stone-800)] text-sm font-medium mb-8 shadow-sm hover:bg-[var(--color-stone-200)] transition-colors cursor-default">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-primary)] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-primary)]"></span>
                        </span>
                        Institutional Grade RWA Assets
                    </motion.div>

                    <motion.h1 variants={item} className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-[var(--color-stone-800)]">
                        The Future of <br />
                        <span className="text-[var(--color-primary)]">Real World Assets</span>
                    </motion.h1>

                    <motion.p variants={item} className="text-xl text-[var(--color-stone-500)] mb-10 max-w-2xl mx-auto leading-relaxed">
                        Experience the perfect fusion of traditional finance and blockchain technology.
                        Secure, transparent, and yield-generating assets.
                    </motion.p>

                    <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button size="lg" className="w-full sm:w-auto gap-2 text-lg h-14 px-8">
                            Start Minting <ArrowRight className="w-5 h-5" />
                        </Button>
                        <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg h-14 px-8 bg-white/50">
                            View Documentation
                        </Button>
                    </motion.div>

                    <motion.div variants={item} className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: ShieldCheck, title: "Bank-Grade Security", desc: "Audited smart contracts and insured custody." },
                            { icon: Globe, title: "Global Access", desc: "Trade 24/7 from anywhere in the world." },
                            { icon: Zap, title: "Instant Settlement", desc: "Zero friction with T+0 settlement times." },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="stone-card p-6 rounded-2xl text-left"
                            >
                                <div className="w-12 h-12 rounded-xl bg-[var(--color-stone-200)] flex items-center justify-center text-[var(--color-primary)] mb-4">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-[var(--color-stone-800)]">{item.title}</h3>
                                <p className="text-[var(--color-stone-500)] text-sm">{item.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
