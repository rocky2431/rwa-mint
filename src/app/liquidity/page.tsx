"use client"

import { useState } from "react"
import { Navbar } from "@/components/Navbar"
import { SwapView } from "@/components/liquidity/SwapView"
import { PoolsView } from "@/components/liquidity/PoolsView"
import { MyLiquidityView } from "@/components/liquidity/MyLiquidityView"
import { motion, AnimatePresence } from "framer-motion"

export default function LiquidityPage() {
    const [activeTab, setActiveTab] = useState<"swap" | "pools" | "my-liquidity">("swap")

    const tabs = [
        { id: "swap", label: "Swap" },
        { id: "pools", label: "Pools" },
        { id: "my-liquidity", label: "My Liquidity" },
    ]

    return (
        <main className="min-h-screen bg-background selection:bg-[var(--color-primary)] selection:text-white">
            <Navbar />

            <div className="pt-28 pb-20 container mx-auto px-4">
                {/* Tab Navigation */}
                <div className="flex justify-center mb-8">
                    <div className="bg-[var(--color-stone-100)] p-1 rounded-xl inline-flex border border-[var(--color-stone-200)]">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={`relative px-6 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === tab.id
                                    ? "text-[var(--color-primary)]"
                                    : "text-[var(--color-stone-500)] hover:text-[var(--color-stone-800)]"
                                    }`}
                            >
                                {activeTab === tab.id && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-white rounded-lg shadow-sm border border-[var(--color-stone-200)]"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Area */}
                <div className="max-w-6xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            {activeTab === "swap" && <SwapView />}
                            {activeTab === "pools" && <PoolsView />}
                            {activeTab === "my-liquidity" && <MyLiquidityView />}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </main>
    )
}
