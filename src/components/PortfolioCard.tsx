import Image from "next/image"
import { Clock, TrendingUp } from "lucide-react"

interface PortfolioCardProps {
    id: number
    baseApy: number
    boostApy: number
    maturityDate: string
}

export function PortfolioCard({ id, baseApy, boostApy, maturityDate }: PortfolioCardProps) {
    const totalApy = (baseApy + boostApy).toFixed(2)

    return (
        <div className="stone-card rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden relative border border-[var(--color-stone-200)]">
                        <Image
                            src="/nft-preview.jpg"
                            alt="Bond Preview"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <h3 className="font-bold text-[var(--color-stone-800)]">Bond #{id}</h3>
                        <p className="text-xs text-[var(--color-stone-500)]">Series A • 2024</p>
                    </div>
                </div>
                <div className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] px-2 py-1 rounded-lg text-xs font-bold">
                    ACTIVE
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <p className="text-xs text-[var(--color-stone-500)] uppercase tracking-wider mb-1">Base APY</p>
                    <p className="text-lg font-bold text-[var(--color-stone-800)]">{baseApy.toFixed(2)}%</p>
                </div>
                <div>
                    <p className="text-xs text-[var(--color-stone-500)] uppercase tracking-wider mb-1">Total APY</p>
                    <p className="text-lg font-bold text-[var(--color-primary)] flex items-center gap-1">
                        {totalApy}%
                        <TrendingUp className="w-3 h-3" />
                    </p>
                </div>
            </div>

            <div className="pt-4 border-t border-[var(--color-stone-200)] flex items-center gap-2 text-sm text-[var(--color-stone-500)]">
                <Clock className="w-4 h-4" />
                <span>Matures in <span className="font-medium text-[var(--color-stone-800)]">{maturityDate}</span></span>
            </div>
        </div>
    )
}
