"use client"

import { Button } from "@/components/ui/button"
import { LiquidityStats } from "./LiquidityStats"
import { Wallet } from "lucide-react"

export function MyLiquidityView() {
    return (
        <div className="space-y-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-[var(--color-stone-800)] mb-2">Liquidity Hub</h1>
                <p className="text-[var(--color-stone-500)]">Trade, provide liquidity, earn fees and rewards.</p>
            </div>

            <LiquidityStats />

            <div className="text-center mb-8">
                <h2 className="text-xl font-bold text-[var(--color-primary)] mb-1">My Liquidity & Staking</h2>
                <p className="text-sm text-[var(--color-stone-500)]">Manage your LP positions and stake for PAIMON rewards.</p>
            </div>

            <div className="stone-card rounded-3xl p-8 text-center max-w-2xl mx-auto">
                <h3 className="text-lg font-bold text-[var(--color-stone-800)] mb-6">Liquidity Mining</h3>

                <div className="bg-[var(--color-stone-50)] border border-[var(--color-stone-200)] rounded-2xl p-8 mb-6">
                    <div className="w-16 h-16 bg-[var(--color-stone-100)] rounded-full flex items-center justify-center mx-auto mb-4 text-[var(--color-stone-400)]">
                        <Wallet className="w-8 h-8" />
                    </div>
                    <p className="text-[var(--color-stone-500)] mb-2">No LP positions found</p>
                    <p className="text-xs text-[var(--color-stone-400)]">Add liquidity to a pool to start earning.</p>
                </div>

                <Button className="w-full sm:w-auto min-w-[200px]">
                    Find a Pool
                </Button>
            </div>

            {/* How it works */}
            <div className="bg-[var(--color-stone-100)]/50 rounded-3xl p-8 border border-[var(--color-stone-200)]">
                <h3 className="font-bold text-[var(--color-primary)] mb-6">How Liquidity Mining Works</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { step: 1, title: "Select Pool", desc: "Choose a pair to provide liquidity for." },
                        { step: 2, title: "Add Liquidity", desc: "Deposit tokens to receive LP tokens." },
                        { step: 3, title: "Stake LP Tokens", desc: "Stake your LP tokens in the farm." },
                        { step: 4, title: "Claim Rewards", desc: "Earn PAIMON tokens + trading fees." },
                    ].map((item) => (
                        <div key={item.step} className="text-center">
                            <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white font-bold flex items-center justify-center mx-auto mb-3 shadow-sm">
                                {item.step}
                            </div>
                            <h4 className="font-bold text-[var(--color-stone-800)] text-sm mb-1">{item.title}</h4>
                            <p className="text-xs text-[var(--color-stone-500)]">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
