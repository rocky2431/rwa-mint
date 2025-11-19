"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDownUp, Settings, Info, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

export function SwapView() {
    const [fromAmount, setFromAmount] = useState("")
    const [toAmount, setToAmount] = useState("")

    return (
        <div className="grid lg:grid-cols-12 gap-8">
            {/* Left Column: Swap Interface */}
            <div className="lg:col-span-5">
                <div className="stone-card p-6 rounded-3xl h-full flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-[var(--color-stone-800)]">Swap</h2>
                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-[var(--color-stone-200)]">
                            <Settings className="w-5 h-5 text-[var(--color-stone-500)]" />
                        </Button>
                    </div>

                    <div className="flex-grow flex flex-col justify-center relative gap-6">
                        {/* From Input */}
                        <div className="bg-[var(--color-stone-50)] border border-[var(--color-stone-200)] rounded-2xl p-4">
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-[var(--color-stone-500)]">From</span>
                                <span className="text-[var(--color-stone-500)]">Balance: 99,700.00 USDC</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    value={fromAmount}
                                    onChange={(e) => setFromAmount(e.target.value)}
                                    className="w-full bg-transparent text-3xl font-bold text-[var(--color-stone-800)] outline-none placeholder:text-[var(--color-stone-300)]"
                                />
                                <button className="flex items-center gap-2 bg-white border border-[var(--color-stone-200)] rounded-full px-3 py-1.5 shadow-sm hover:bg-[var(--color-stone-100)] transition-colors">
                                    <div className="w-6 h-6 rounded-full bg-[#2775CA] flex items-center justify-center text-white text-[10px] font-bold">
                                        $
                                    </div>
                                    <span className="font-bold text-[var(--color-stone-800)]">USDC</span>
                                    <span className="text-[var(--color-stone-400)]">▼</span>
                                </button>
                            </div>
                        </div>

                        {/* Swap Direction Button */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                            <button className="w-10 h-10 rounded-xl bg-[var(--color-stone-100)] border border-[var(--color-stone-200)] flex items-center justify-center text-[var(--color-primary)] hover:scale-110 transition-transform shadow-sm">
                                <ArrowDownUp className="w-5 h-5" />
                            </button>
                        </div>

                        {/* To Input */}
                        <div className="bg-[var(--color-stone-50)] border border-[var(--color-stone-200)] rounded-2xl p-4">
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-[var(--color-stone-500)]">To</span>
                                <span className="text-[var(--color-stone-500)]">Balance: 879.00 USDP</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    value={toAmount}
                                    onChange={(e) => setToAmount(e.target.value)}
                                    className="w-full bg-transparent text-3xl font-bold text-[var(--color-stone-800)] outline-none placeholder:text-[var(--color-stone-300)]"
                                />
                                <button className="flex items-center gap-2 bg-white border border-[var(--color-stone-200)] rounded-full px-3 py-1.5 shadow-sm hover:bg-[var(--color-stone-100)] transition-colors">
                                    <div className="w-6 h-6 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white text-[10px] font-bold">
                                        P
                                    </div>
                                    <span className="font-bold text-[var(--color-stone-800)]">USDP</span>
                                    <span className="text-[var(--color-stone-400)]">▼</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div>
                        {/* Action Button */}
                        <Button size="lg" className="w-full h-14 text-lg shadow-md mb-4">
                            Swap Now
                        </Button>

                        <div className="flex justify-between text-xs text-[var(--color-stone-400)] px-2">
                            <span>1 USDC ≈ 1.00 USDP</span>
                            <span className="flex items-center gap-1">
                                <Info className="w-3 h-3" /> Network Cost: $0.01
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Column: Market Info */}
            <div className="lg:col-span-7 space-y-6">
                {/* Chart Card */}
                <div className="stone-card p-6 rounded-3xl h-[400px] flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold text-lg text-[var(--color-stone-800)]">USDC / USDP</h3>
                                <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-md text-xs font-bold">+0.02%</span>
                            </div>
                            <p className="text-sm text-[var(--color-stone-500)]">Nov 19, 2025, 8:59 PM</p>
                        </div>
                        <div className="flex bg-[var(--color-stone-100)] rounded-lg p-1">
                            {["1H", "4H", "1D", "1W"].map((period) => (
                                <button
                                    key={period}
                                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${period === "1H"
                                        ? "bg-white text-[var(--color-primary)] shadow-sm"
                                        : "text-[var(--color-stone-500)] hover:text-[var(--color-stone-800)]"
                                        }`}
                                >
                                    {period}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Mock Chart Visual */}
                    <div className="flex-grow relative bg-[var(--color-stone-50)] rounded-xl border border-[var(--color-stone-200)] overflow-hidden flex items-center justify-center">
                        <div className="absolute inset-0 opacity-50">
                            <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                                <path d="M0,150 C50,140 100,160 150,120 C200,80 250,100 300,60 C350,20 400,40 400,40 L400,200 L0,200 Z" fill="url(#gradient)" />
                                <path d="M0,150 C50,140 100,160 150,120 C200,80 250,100 300,60 C350,20 400,40 400,40" fill="none" stroke="var(--color-primary)" strokeWidth="2" />
                                <defs>
                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <div className="text-[var(--color-stone-400)] text-sm flex flex-col items-center gap-2">
                            <TrendingUp className="w-8 h-8 opacity-50" />
                            <span>No liquidity pool found for this pair (Mock)</span>
                        </div>
                    </div>
                </div>

                {/* Route Card */}
                <div className="stone-card p-6 rounded-3xl">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-[var(--color-stone-800)]">Swap Route</h3>
                        <button className="text-xs text-[var(--color-primary)] hover:underline">Refresh Quote</button>
                    </div>

                    <div className="bg-[var(--color-stone-50)] rounded-xl p-4 border border-[var(--color-stone-200)]">
                        <div className="flex justify-between text-sm mb-4">
                            <span className="font-medium text-[var(--color-stone-800)]">1 USDC</span>
                            <span className="font-medium text-[var(--color-stone-800)]">≈ 1.00 USDP</span>
                        </div>

                        <div className="relative h-10 flex items-center">
                            {/* Route Line */}
                            <div className="absolute left-0 right-0 h-0.5 bg-[var(--color-stone-200)] top-1/2 -translate-y-1/2 z-0" />

                            {/* Route Nodes */}
                            <div className="w-full flex justify-between relative z-10">
                                <div className="bg-[var(--color-primary)] text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">USDC</div>
                                <div className="bg-[var(--color-stone-200)] text-[var(--color-stone-600)] px-3 py-1 rounded-full text-xs font-bold">V3 Pool</div>
                                <div className="bg-[var(--color-primary)] text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">USDP</div>
                            </div>
                        </div>

                        <div className="flex justify-between text-xs text-[var(--color-stone-400)] mt-4">
                            <span>Paimon DEX</span>
                            <span>-0.01% Slippage</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
