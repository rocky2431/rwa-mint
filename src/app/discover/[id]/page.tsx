"use client"

import { Navbar } from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ShieldCheck, TrendingUp, Clock, FileText, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useParams } from "next/navigation"

// Mock Data (Ideally fetched based on ID)
const PROJECT_DETAILS = {
    id: "1",
    name: "Blackstone Private Credit Fund",
    ticker: "BCRED",
    description: "BCRED is a perpetual-life, non-traded business development company that seeks to invest primarily in privately originated senior secured debt of U.S. private companies.",
    apy: "10.3%",
    term: "Open-ended",
    minInvestment: "$100",
    riskRating: "AA",
    assetType: "Private Credit",
    totalRaise: 5000000,
    currentRaise: 3250000,
    highlights: [
        "Senior Secured Focus: 90%+ of portfolio in senior secured loans.",
        "Institutional Grade: Managed by Blackstone, the world's largest alternative asset manager.",
        "Monthly Income: Distributions are declared and paid monthly."
    ],
    specs: [
        { label: "Issuer", value: "Blackstone Private Credit Fund" },
        { label: "Asset Class", value: "Private Debt" },
        { label: "Structure", value: "Business Development Company (BDC)" },
        { label: "Yield Source", value: "Floating Rate Loans" },
        { label: "Liquidity", value: "Quarterly (up to 5% of NAV)" },
    ],
    documents: [
        { name: "Offering Memorandum", size: "2.4 MB" },
        { name: "Asset Audit Report", size: "1.1 MB" },
        { name: "Risk Disclosure", size: "0.8 MB" },
    ]
}

export default function ProjectDetailPage() {
    const params = useParams()
    // In a real app, fetch data using params.id
    const project = PROJECT_DETAILS

    const progress = (project.currentRaise / project.totalRaise) * 100

    return (
        <main className="min-h-screen bg-background selection:bg-[var(--color-primary)] selection:text-white">
            <Navbar />

            {/* Banner Image */}
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-[var(--color-stone-300)] to-transparent -z-10">
                {/* Placeholder for real banner */}
                <div className="absolute inset-0 bg-[url('/nft-preview.jpg')] bg-cover bg-center opacity-20 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-background)]/80 to-[var(--color-background)]" />
            </div>

            <div className="pt-32 pb-20 container mx-auto px-4">
                {/* Breadcrumb */}
                <Link href="/discover" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-stone-500)] hover:text-[var(--color-primary)] mb-8 transition-colors backdrop-blur-sm bg-white/30 px-3 py-1.5 rounded-full border border-white/40">
                    <ArrowLeft className="w-4 h-4" /> Back to Launchpad
                </Link>

                <div className="grid lg:grid-cols-12 gap-12 max-w-7xl mx-auto">

                    {/* Left Column: Content */}
                    <div className="lg:col-span-8 space-y-10">

                        {/* Hero Header */}
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-20 h-20 rounded-2xl bg-white shadow-xl flex items-center justify-center text-3xl font-bold text-[var(--color-primary)] border-4 border-[var(--color-stone-50)]">
                                    {project.ticker[0]}
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="bg-[var(--color-stone-800)] text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                            {project.assetType}
                                        </span>
                                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm shadow-green-500/20">
                                            <CheckCircle2 className="w-3 h-3" /> Live
                                        </span>
                                    </div>
                                    <h1 className="text-5xl font-bold text-[var(--color-stone-800)] tracking-tight">{project.name}</h1>
                                </div>
                            </div>
                            <p className="text-xl text-[var(--color-stone-600)] leading-relaxed max-w-3xl">{project.description}</p>
                        </div>

                        {/* Key Stats Row - Glassmorphic */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="stone-card p-5 rounded-2xl bg-white/60 backdrop-blur-md border-[var(--color-stone-200)]">
                                <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-stone-400)] mb-2 flex items-center gap-1">
                                    <TrendingUp className="w-3 h-3" /> Target APY
                                </div>
                                <div className="text-3xl font-bold text-[var(--color-primary)]">{project.apy}</div>
                            </div>
                            <div className="stone-card p-5 rounded-2xl bg-white/60 backdrop-blur-md border-[var(--color-stone-200)]">
                                <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-stone-400)] mb-2 flex items-center gap-1">
                                    <ShieldCheck className="w-3 h-3" /> Risk Rating
                                </div>
                                <div className="text-3xl font-bold text-[var(--color-stone-800)]">{project.riskRating}</div>
                            </div>
                            <div className="stone-card p-5 rounded-2xl bg-white/60 backdrop-blur-md border-[var(--color-stone-200)]">
                                <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-stone-400)] mb-2 flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> Term
                                </div>
                                <div className="text-2xl font-bold text-[var(--color-stone-800)]">{project.term}</div>
                            </div>
                            <div className="stone-card p-5 rounded-2xl bg-white/60 backdrop-blur-md border-[var(--color-stone-200)]">
                                <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-stone-400)] mb-2 flex items-center gap-1">
                                    <AlertCircle className="w-3 h-3" /> Min Invest
                                </div>
                                <div className="text-2xl font-bold text-[var(--color-stone-800)]">{project.minInvestment}</div>
                            </div>
                        </div>

                        {/* Highlights - Cards */}
                        <section>
                            <h2 className="text-2xl font-bold text-[var(--color-stone-800)] mb-6 flex items-center gap-2">
                                <div className="w-1 h-6 bg-[var(--color-primary)] rounded-full" />
                                Investment Highlights
                            </h2>
                            <div className="grid gap-4">
                                {project.highlights.map((highlight, i) => (
                                    <div key={i} className="flex gap-5 items-start p-6 bg-white rounded-3xl border border-[var(--color-stone-100)] shadow-sm hover:shadow-md transition-shadow">
                                        <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center flex-shrink-0 text-[var(--color-primary)]">
                                            <CheckCircle2 className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[var(--color-stone-800)] font-medium text-lg leading-relaxed">{highlight}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Asset Specs Table */}
                        <section>
                            <h2 className="text-2xl font-bold text-[var(--color-stone-800)] mb-6 flex items-center gap-2">
                                <div className="w-1 h-6 bg-[var(--color-primary)] rounded-full" />
                                Asset Details
                            </h2>
                            <div className="stone-card rounded-3xl overflow-hidden border border-[var(--color-stone-200)]">
                                <table className="w-full">
                                    <tbody className="divide-y divide-[var(--color-stone-100)]">
                                        {project.specs.map((spec, i) => (
                                            <tr key={i} className="hover:bg-[var(--color-stone-50)] transition-colors group">
                                                <td className="px-8 py-5 text-sm font-medium text-[var(--color-stone-500)] w-1/3 group-hover:text-[var(--color-primary)] transition-colors">{spec.label}</td>
                                                <td className="px-8 py-5 text-sm font-bold text-[var(--color-stone-800)]">{spec.value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* Documents */}
                        <section>
                            <h2 className="text-2xl font-bold text-[var(--color-stone-800)] mb-6 flex items-center gap-2">
                                <div className="w-1 h-6 bg-[var(--color-primary)] rounded-full" />
                                Compliance Documents
                            </h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                {project.documents.map((doc, i) => (
                                    <div key={i} className="flex items-center justify-between p-5 bg-white border border-[var(--color-stone-200)] rounded-2xl hover:border-[var(--color-primary)] hover:shadow-md transition-all group cursor-pointer">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-[var(--color-stone-50)] rounded-xl flex items-center justify-center text-[var(--color-stone-400)] group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors">
                                                <FileText className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-[var(--color-stone-800)] text-sm mb-0.5">{doc.name}</p>
                                                <p className="text-xs text-[var(--color-stone-400)]">{doc.size} • PDF</p>
                                            </div>
                                        </div>
                                        <div className="w-8 h-8 rounded-full bg-[var(--color-stone-50)] flex items-center justify-center group-hover:bg-[var(--color-primary)]/10 transition-colors">
                                            <ExternalLink className="w-4 h-4 text-[var(--color-stone-400)] group-hover:text-[var(--color-primary)]" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </div>

                    {/* Right Column: Investment Card (Sticky) */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-32 space-y-6">
                            <div className="stone-card p-8 rounded-[2rem] shadow-xl border-[var(--color-primary)]/20 border bg-white/80 backdrop-blur-xl">
                                <div className="mb-8">
                                    <div className="flex justify-between text-sm font-bold text-[var(--color-stone-500)] mb-3">
                                        <span>Total Raised</span>
                                        <span className="text-[var(--color-primary)]">{progress.toFixed(1)}%</span>
                                    </div>
                                    <div className="h-4 bg-[var(--color-stone-100)] rounded-full overflow-hidden mb-3 shadow-inner">
                                        <div className="h-full bg-[var(--color-primary)] rounded-full shadow-sm" style={{ width: `${progress}%` }} />
                                    </div>
                                    <div className="flex justify-between text-xs font-bold text-[var(--color-stone-800)]">
                                        <span>${project.currentRaise.toLocaleString()}</span>
                                        <span className="text-[var(--color-stone-400)]">Goal: ${project.totalRaise.toLocaleString()}</span>
                                    </div>
                                </div>

                                <div className="space-y-5">
                                    <div className="bg-[var(--color-stone-50)] border border-[var(--color-stone-200)] rounded-2xl p-5">
                                        <div className="flex justify-between text-xs font-bold text-[var(--color-stone-500)] mb-3">
                                            <span>Invest Amount</span>
                                            <span className="text-[var(--color-primary)] cursor-pointer hover:underline">Max: 99,700 USDC</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="number"
                                                placeholder="0.00"
                                                className="w-full bg-transparent text-3xl font-bold text-[var(--color-stone-800)] outline-none placeholder:text-[var(--color-stone-300)]"
                                            />
                                            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-[var(--color-stone-200)] shadow-sm">
                                                <div className="w-6 h-6 bg-[#2775CA] rounded-full flex items-center justify-center text-white text-[10px] font-bold">$</div>
                                                <span className="text-sm font-bold text-[var(--color-stone-800)]">USDC</span>
                                            </div>
                                        </div>
                                    </div>

                                    <Button size="lg" className="w-full text-lg h-14 shadow-lg shadow-[var(--color-primary)]/20 rounded-2xl font-bold">
                                        Invest Now
                                    </Button>

                                    <p className="text-center text-xs text-[var(--color-stone-400)] leading-relaxed px-4">
                                        By investing, you agree to the <span className="underline cursor-pointer hover:text-[var(--color-primary)]">Terms of Service</span> and <span className="underline cursor-pointer hover:text-[var(--color-primary)]">Risk Disclosure</span>.
                                    </p>
                                </div>
                            </div>

                            {/* Timeline Widget */}
                            <div className="p-8 rounded-[2rem] bg-white border border-[var(--color-stone-200)] shadow-sm">
                                <h3 className="font-bold text-[var(--color-stone-800)] mb-6 text-lg">Timeline</h3>
                                <div className="space-y-6 relative pl-2">
                                    <div className="absolute left-[15px] top-3 bottom-3 w-0.5 bg-[var(--color-stone-200)]" />
                                    {[
                                        { label: "Sale Start", date: "Nov 15, 2025", active: true },
                                        { label: "Sale End", date: "Dec 15, 2025", active: false },
                                        { label: "Distribution", date: "Monthly", active: false },
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-4 relative z-10">
                                            <div className={`w-8 h-8 rounded-full border-4 flex-shrink-0 flex items-center justify-center bg-white ${item.active
                                                    ? "border-[var(--color-primary)]"
                                                    : "border-[var(--color-stone-200)]"
                                                }`}>
                                                {item.active && <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)]" />}
                                            </div>
                                            <div className="pt-1">
                                                <p className={`text-sm font-bold ${item.active ? "text-[var(--color-stone-800)]" : "text-[var(--color-stone-500)]"}`}>{item.label}</p>
                                                <p className="text-xs text-[var(--color-stone-400)] font-medium">{item.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    )
}
