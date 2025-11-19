"use client"

import { motion } from "framer-motion"
import { Wallet, TrendingUp, ArrowUpRight, ArrowDownLeft, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ProfileView() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-between items-end"
            >
                <div>
                    <h2 className="text-3xl font-bold text-[var(--color-stone-800)]">Overview</h2>
                    <p className="text-[var(--color-stone-500)]">Welcome back, here's your portfolio summary.</p>
                </div>
                <div className="text-right hidden md:block">
                    <div className="text-sm text-[var(--color-stone-400)] font-bold uppercase tracking-wider">Net Worth</div>
                    <div className="text-2xl font-bold text-[var(--color-stone-800)]">$12,450.00</div>
                </div>
            </motion.div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Main Asset Card - Large */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="md:col-span-2 bg-[var(--color-stone-800)] rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl group"
                >
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-primary)]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[var(--color-primary)]/30 transition-colors duration-700" />

                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="text-white/60 font-medium mb-1">Total Balance</div>
                                <div className="text-5xl font-bold tracking-tight">$12,450.00</div>
                                <div className="flex items-center gap-2 mt-2 text-green-400 bg-green-400/10 w-fit px-2 py-1 rounded-lg text-sm font-bold">
                                    <TrendingUp className="w-4 h-4" /> +2.4% (24h)
                                </div>
                            </div>
                            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                                <Wallet className="w-6 h-6 text-white" />
                            </div>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                                <div className="text-white/60 text-xs uppercase tracking-wider mb-1">USDP Balance</div>
                                <div className="text-xl font-bold">5,000.00</div>
                            </div>
                            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                                <div className="text-white/60 text-xs uppercase tracking-wider mb-1">ETH Balance</div>
                                <div className="text-xl font-bold">3.2772</div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Membership Card - Tall */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-[var(--color-stone-100)] rounded-[2rem] p-8 border border-[var(--color-stone-200)] shadow-xl flex flex-col justify-between relative overflow-hidden"
                >
                    <div className="absolute -bottom-10 -right-10 text-[var(--color-stone-300)]/20">
                        <CreditCard className="w-64 h-64" />
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <span className="px-3 py-1 rounded-full bg-[var(--color-stone-200)] text-[var(--color-stone-600)] text-xs font-bold uppercase tracking-wider">Gold Member</span>
                            <CreditCard className="w-6 h-6 text-[var(--color-stone-400)]" />
                        </div>
                        <div className="text-[var(--color-stone-500)] font-medium mb-1">Paimon Points</div>
                        <div className="text-4xl font-bold text-[var(--color-stone-800)]">850</div>
                    </div>

                    <div className="space-y-3">
                        <div className="h-2 bg-[var(--color-stone-200)] rounded-full overflow-hidden">
                            <div className="h-full bg-[var(--color-primary)] w-[70%]" />
                        </div>
                        <p className="text-xs text-[var(--color-stone-500)] font-medium">150 points to Platinum</p>
                    </div>
                </motion.div>

                {/* Action Cards - Small */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-[2rem] p-6 border border-[var(--color-stone-200)] shadow-lg hover:shadow-xl transition-all cursor-pointer group"
                >
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-stone-100)] text-[var(--color-stone-600)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-[var(--color-primary)] group-hover:text-white">
                        <ArrowDownLeft className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-[var(--color-stone-800)] text-lg">Deposit</h3>
                    <p className="text-sm text-[var(--color-stone-500)]">Add funds to your wallet</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-[2rem] p-6 border border-[var(--color-stone-200)] shadow-lg hover:shadow-xl transition-all cursor-pointer group"
                >
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-stone-100)] text-[var(--color-stone-600)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-[var(--color-primary)] group-hover:text-white">
                        <ArrowUpRight className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-[var(--color-stone-800)] text-lg">Withdraw</h3>
                    <p className="text-sm text-[var(--color-stone-500)]">Transfer to external wallet</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white rounded-[2rem] p-6 border border-[var(--color-stone-200)] shadow-lg hover:shadow-xl transition-all cursor-pointer group md:col-span-1"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-[var(--color-stone-800)]">Recent Activity</h3>
                        <Button variant="ghost" size="sm" className="text-[var(--color-primary)]">View All</Button>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[var(--color-stone-100)] flex items-center justify-center text-[var(--color-stone-500)]">
                                    <ArrowDownLeft className="w-4 h-4" />
                                </div>
                                <div>
                                    <div className="font-bold text-[var(--color-stone-800)]">Received USDP</div>
                                    <div className="text-xs text-[var(--color-stone-400)]">Today, 10:23 AM</div>
                                </div>
                            </div>
                            <div className="font-bold text-green-600">+500.00</div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    )
}
