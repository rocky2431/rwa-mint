import { AnimatedNumber } from "@/components/ui/AnimatedNumber"

interface StatProps {
    label: string
    value: string | number
    subValue?: string
    isCurrency?: boolean
}

export function LiquidityStats() {
    const stats: StatProps[] = [
        { label: "Total TVL", value: 4150000, subValue: "+12.3%", isCurrency: true },
        { label: "24h Volume", value: 1630000, subValue: "4.4m txs", isCurrency: true },
        { label: "Your LP Value", value: 0.00, subValue: "0 positions", isCurrency: true },
        { label: "Your Rewards", value: "0 PAIMON", subValue: "Unclaimed", isCurrency: false },
    ]

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
                <div key={i} className="stone-card p-6 rounded-2xl">
                    <p className="text-xs font-medium text-[var(--color-stone-500)] uppercase tracking-wider mb-2">
                        {stat.label}
                    </p>
                    <div className="text-2xl font-bold text-[var(--color-stone-800)] mb-1">
                        {stat.isCurrency && typeof stat.value === 'number' ? (
                            <AnimatedNumber value={stat.value} prefix="$" />
                        ) : (
                            stat.value
                        )}
                    </div>
                    <p className={`text-xs ${stat.subValue?.includes('+') ? 'text-green-600' : 'text-[var(--color-stone-400)]'}`}>
                        {stat.subValue}
                    </p>
                </div>
            ))}
        </div>
    )
}
