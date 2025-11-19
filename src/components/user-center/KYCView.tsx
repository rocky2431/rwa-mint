"use client"

import { motion } from "framer-motion"
import { CheckCircle2, Circle, Shield, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function KYCView() {
    return (
        <div className="space-y-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-3xl font-bold text-[var(--color-stone-800)] mb-2">Verification Status</h2>
                <p className="text-[var(--color-stone-500)]">Complete identity verification to unlock full platform features.</p>
            </motion.div>

            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-[var(--color-stone-200)] shadow-xl relative overflow-hidden">
                {/* Decorative */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-primary)]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <div className="relative z-10 max-w-3xl mx-auto">
                    {/* Step 1: Completed */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="flex gap-6 relative pb-12"
                    >
                        <div className="flex flex-col items-center">
                            <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center shadow-lg shadow-[var(--color-primary)]/20 z-10">
                                <CheckCircle2 className="w-6 h-6" />
                            </div>
                            <div className="w-0.5 bg-[var(--color-primary)]/30 flex-grow absolute top-10 bottom-0 left-5 -ml-[1px]" />
                        </div>
                        <div className="flex-grow pt-1">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-[var(--color-stone-800)]">Level 1: Basic</h3>
                                <span className="px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-bold">Verified</span>
                            </div>
                            <p className="text-[var(--color-stone-500)] mb-4">Email verification and basic profile setup.</p>
                            <div className="bg-[var(--color-stone-50)] rounded-xl p-4 border border-[var(--color-stone-200)]">
                                <div className="text-sm font-bold text-[var(--color-stone-600)] mb-2">Unlocked Features:</div>
                                <ul className="grid grid-cols-2 gap-2 text-sm text-[var(--color-stone-500)]">
                                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[var(--color-primary)]" /> Deposit Crypto</li>
                                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[var(--color-primary)]" /> Basic Trading</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>

                    {/* Step 2: Current */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex gap-6 relative pb-12"
                    >
                        <div className="flex flex-col items-center">
                            <div className="w-10 h-10 rounded-full bg-white border-4 border-[var(--color-primary)] text-[var(--color-primary)] flex items-center justify-center shadow-lg z-10 relative">
                                <div className="w-3 h-3 bg-[var(--color-primary)] rounded-full animate-pulse" />
                            </div>
                            <div className="w-0.5 bg-[var(--color-stone-200)] flex-grow absolute top-10 bottom-0 left-5 -ml-[1px]" />
                        </div>
                        <div className="flex-grow pt-1">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-[var(--color-stone-800)]">Level 2: Advanced</h3>
                                <span className="px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-bold border border-[var(--color-primary)]/20">In Progress</span>
                            </div>
                            <p className="text-[var(--color-stone-500)] mb-4">Government ID verification for higher limits.</p>
                            <Button className="w-full md:w-auto shadow-lg shadow-blue-200">
                                Continue Verification
                            </Button>
                        </div>
                    </motion.div>

                    {/* Step 3: Locked */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex gap-6 relative"
                    >
                        <div className="flex flex-col items-center">
                            <div className="w-10 h-10 rounded-full bg-[var(--color-stone-100)] text-[var(--color-stone-400)] flex items-center justify-center z-10">
                                <Lock className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="flex-grow pt-1 opacity-60">
                            <h3 className="text-xl font-bold text-[var(--color-stone-800)] mb-1">Level 3: Institutional</h3>
                            <p className="text-[var(--color-stone-500)]">For corporate entities and large volume trading.</p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    )
}
