import { Navbar } from "@/components/Navbar"
import { PortfolioCard } from "@/components/PortfolioCard"

export default function BondsPage() {
    // Mock data
    const bonds = [
        { id: 1042, baseApy: 2.0, boostApy: 1.5, maturityDate: "89d 12h" },
        { id: 1043, baseApy: 2.0, boostApy: 0.5, maturityDate: "92d 04h" },
        { id: 1045, baseApy: 2.0, boostApy: 2.0, maturityDate: "120d 00h" },
    ]

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <div className="pt-32 pb-20 container mx-auto px-4">
                <div className="mb-12 text-center">
                    <h1 className="text-4xl font-bold text-[var(--color-stone-800)] mb-4">Your Bond NFTs</h1>
                    <p className="text-[var(--color-stone-500)]">Manage your RWA holdings and track your yields.</p>
                </div>

                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {[
                        { label: "Total Invested", value: "$3,000.00" },
                        { label: "Avg. APY", value: "3.16%" },
                        { label: "Est. Daily Yield", value: "$0.26" },
                    ].map((stat, i) => (
                        <div key={i} className="stone-card p-6 rounded-2xl text-center">
                            <p className="text-sm text-[var(--color-stone-500)] mb-1">{stat.label}</p>
                            <p className="text-2xl font-bold text-[var(--color-stone-800)]">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* NFT Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bonds.map((bond) => (
                        <PortfolioCard key={bond.id} {...bond} />
                    ))}
                </div>
            </div>
        </main>
    )
}
