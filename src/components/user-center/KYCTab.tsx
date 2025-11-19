"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Shield, CheckCircle2, Lock, ChevronRight, FileCheck } from "lucide-react"

export function KYCTab() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
        >
            <div className="text-center max-w-2xl mx-auto mb-8">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-blue-600">
                    <Shield className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-[var(--color-stone-800)] mb-2">Identity Verification</h2>
                <p className="text-[var(--color-stone-500)]">
                    Complete KYC verification to unlock higher withdrawal limits and access exclusive RWA investment opportunities.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Level 1 */}
                <div className="bg-white rounded-3xl border-2 border-green-500/20 p-6 relative overflow-hidden shadow-sm">
                    <div className="absolute top-0 right-0 bg-green-100 text-green-700 px-4 py-1 rounded-bl-2xl text-xs font-bold border-l border-b border-green-200">
                        Verified
                    </div>

                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-[var(--color-stone-800)]">Level 1</h3>
                            <p className="text-xs text-[var(--color-stone-500)]">Basic Verification</p>
                        </div>
                    </div>

                    <ul className="space-y-3 mb-6">
                        <li className="flex items-center gap-2 text-sm text-[var(--color-stone-600)]">
                            <CheckCircle2 className="w-4 h-4 text-green-500" /> Deposit Crypto
                        </li>
                        <li className="flex items-center gap-2 text-sm text-[var(--color-stone-600)]">
                            <CheckCircle2 className="w-4 h-4 text-green-500" /> Basic Withdrawal Limits
                        </li>
                        <li className="flex items-center gap-2 text-sm text-[var(--color-stone-600)]">
                            <CheckCircle2 className="w-4 h-4 text-green-500" /> Participate in Public Sales
                        </li>
                    </ul>

                    <Button disabled className="w-full bg-green-50 text-green-600 border border-green-200 hover:bg-green-100 opacity-100 font-bold">
                        Completed
                    </Button>
                </div>

                {/* Level 2 */}
                <div className="bg-[var(--color-stone-50)] rounded-3xl border border-[var(--color-stone-200)] p-6 relative overflow-hidden">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-[var(--color-stone-200)] flex items-center justify-center text-[var(--color-stone-500)]">
                            <Lock className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-[var(--color-stone-800)]">Level 2</h3>
                            <p className="text-xs text-[var(--color-stone-500)]">Advanced Verification</p>
                        </div>
                    </div>

                    <ul className="space-y-3 mb-6">
                        <li className="flex items-center gap-2 text-sm text-[var(--color-stone-600)]">
                            <FileCheck className="w-4 h-4 text-[var(--color-stone-400)]" /> Unlimited Withdrawals
                        </li>
                        <li className="flex items-center gap-2 text-sm text-[var(--color-stone-600)]">
                            <FileCheck className="w-4 h-4 text-[var(--color-stone-400)]" /> Access Private Credit Pools
                        </li>
                        <li className="flex items-center gap-2 text-sm text-[var(--color-stone-600)]">
                            <FileCheck className="w-4 h-4 text-[var(--color-stone-400)]" /> OTC Trading Desk
                        </li>
                    </ul>

                    <Button className="w-full shadow-md gap-2">
                        Start Verification <ChevronRight className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </motion.div>
    )
}
