"use client"

import { Copy, Wallet, User, Clock, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function ProfileTab() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            {/* Header Card */}
            <div className="bg-white rounded-3xl p-8 border border-[var(--color-stone-200)] shadow-sm flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-blue-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg ring-4 ring-[var(--color-stone-50)]">
                    U
                </div>
                <div className="flex-grow text-center md:text-left">
                    <h2 className="text-2xl font-bold text-[var(--color-stone-800)] mb-2">Web3 User</h2>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                        <div className="flex items-center gap-2 bg-[var(--color-stone-100)] px-3 py-1.5 rounded-full border border-[var(--color-stone-200)]">
                            <Wallet className="w-4 h-4 text-[var(--color-stone-500)]" />
                            <span className="text-sm font-mono text-[var(--color-stone-600)]">0x9046...E62F</span>
                            <button className="hover:text-[var(--color-primary)] transition-colors">
                                <Copy className="w-3.5 h-3.5" />
                            </button>
                        </div>
                        <span className="px-3 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-bold border border-green-200 flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            Connected
                        </span>
                    </div>
                </div>
                <Button variant="outline" className="border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white">
                    Disconnect Wallet
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6">
                <div className="stone-card p-6 rounded-3xl">
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-stone-400)] mb-2">Total Balance</div>
                    <div className="text-3xl font-bold text-[var(--color-stone-800)] mb-1">$12,450.00</div>
                    <div className="text-xs text-[var(--color-stone-500)]">≈ 3.2772 ETH</div>
                </div>
                <div className="stone-card p-6 rounded-3xl">
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-stone-400)] mb-2">USDP Holdings</div>
                    <div className="text-3xl font-bold text-[var(--color-primary)] mb-1">5,000.00</div>
                    <div className="text-xs text-[var(--color-stone-500)]">Stablecoin Balance</div>
                </div>
                <div className="stone-card p-6 rounded-3xl">
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-stone-400)] mb-2">Paimon Points</div>
                    <div className="text-3xl font-bold text-[#F59E0B] mb-1">850</div>
                    <div className="text-xs text-[var(--color-stone-500)]">Rank: Gold Member</div>
                </div>
            </div>

            {/* Info List */}
            <div className="bg-white rounded-3xl border border-[var(--color-stone-200)] overflow-hidden">
                <div className="p-6 border-b border-[var(--color-stone-100)]">
                    <h3 className="font-bold text-lg text-[var(--color-stone-800)]">Account Details</h3>
                </div>
                <div className="divide-y divide-[var(--color-stone-100)]">
                    <div className="p-6 flex justify-between items-center hover:bg-[var(--color-stone-50)] transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[var(--color-stone-100)] flex items-center justify-center text-[var(--color-stone-500)]">
                                <User className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-[var(--color-stone-800)] text-sm">User ID</p>
                                <p className="text-xs text-[var(--color-stone-500)]">#8839201</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 flex justify-between items-center hover:bg-[var(--color-stone-50)] transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[var(--color-stone-100)] flex items-center justify-center text-[var(--color-stone-500)]">
                                <Clock className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-[var(--color-stone-800)] text-sm">Last Login</p>
                                <p className="text-xs text-[var(--color-stone-500)]">Nov 19, 2025, 08:52 PM</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 flex justify-between items-center hover:bg-[var(--color-stone-50)] transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[var(--color-stone-100)] flex items-center justify-center text-[var(--color-stone-500)]">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-[var(--color-stone-800)] text-sm">Security Level</p>
                                <p className="text-xs text-green-600 font-bold">High</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
