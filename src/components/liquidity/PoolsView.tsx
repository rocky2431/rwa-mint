"use client"

import { Button } from "@/components/ui/button"
import { LiquidityStats } from "./LiquidityStats"
import { Plus } from "lucide-react"

export function PoolsView() {
    const pools = [
        { pair: "USDC/USDP", tvl: "$100,000.00", apr: "5.2%", fee: "0.05%" },
        { pair: "USDC/ETH", tvl: "$1,000.00", apr: "12.4%", fee: "0.3%" },
        { pair: "USDP/PAIMON", tvl: "$123,499.00", apr: "42.0%", fee: "1.0%" },
    ]

    return (
        <div className="space-y-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-[var(--color-stone-800)] mb-2">Liquidity Hub</h1>
                <p className="text-[var(--color-stone-500)]">Trade, provide liquidity, earn fees and rewards.</p>
            </div>

            <LiquidityStats />

            <div className="stone-card rounded-3xl overflow-hidden">
                <div className="p-6 border-b border-[var(--color-stone-200)]">
                    <h2 className="text-xl font-bold text-[var(--color-stone-800)]">Liquidity Pools</h2>
                    <p className="text-sm text-[var(--color-stone-500)]">Browse pools, add/remove liquidity, earn trading fees.</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-[var(--color-stone-50)] text-left text-xs font-medium text-[var(--color-stone-500)] uppercase tracking-wider">
                                <th className="px-6 py-4">Pool</th>
                                <th className="px-6 py-4">TVL</th>
                                <th className="px-6 py-4">APR</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--color-stone-200)]">
                            {pools.map((pool, i) => (
                                <tr key={i} className="hover:bg-[var(--color-stone-50)] transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex -space-x-2">
                                                <div className="w-8 h-8 rounded-full bg-[var(--color-stone-200)] border-2 border-white" />
                                                <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] border-2 border-white" />
                                            </div>
                                            <span className="font-bold text-[var(--color-stone-800)]">{pool.pair}</span>
                                            <span className="text-xs bg-[var(--color-stone-200)] px-2 py-0.5 rounded-full text-[var(--color-stone-600)]">{pool.fee}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-[var(--color-stone-800)] font-medium">{pool.tvl}</td>
                                    <td className="px-6 py-4 text-green-600 font-bold">~{pool.apr}</td>
                                    <td className="px-6 py-4 text-right">
                                        <Button size="sm" className="gap-1 shadow-sm">
                                            <Plus className="w-4 h-4" /> Add
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
