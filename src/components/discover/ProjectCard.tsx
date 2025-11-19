"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, ShieldCheck, Clock, Coins, TrendingUp } from "lucide-react"
import Link from "next/link"

export interface Project {
    id: string
    name: string
    ticker: string
    description: string
    apy: string
    term: string
    minInvestment: string
    riskRating: "AAA" | "AA" | "A" | "BBB"
    assetType: "Private Credit" | "Real Estate" | "Treasury"
    totalRaise: number
    currentRaise: number
    status: "Live" | "Upcoming" | "Closed"
}

interface ProjectCardProps {
    project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
    const progress = (project.currentRaise / project.totalRaise) * 100

    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="group relative bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-[var(--color-stone-200)] flex flex-col h-full"
        >
            {/* Image Header */}
            <div className="relative h-48 overflow-hidden">
                {/* Placeholder Gradient/Image - In real app use Next/Image */}
                <div className="absolute inset-0 bg-[var(--color-stone-300)] group-hover:scale-105 transition-transform duration-700 ease-out">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                </div>

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 text-[var(--color-stone-800)] backdrop-blur-md shadow-sm">
                        {project.assetType}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm ${project.status === "Live"
                        ? "bg-green-500 text-white"
                        : "bg-white/20 text-white border border-white/30"
                        }`}>
                        {project.status}
                    </span>
                </div>
            </div>

            {/* Ticker Logo (Floating - Now outside overflow-hidden) */}
            <div className="px-6 -mt-7 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-xl font-bold text-[var(--color-primary)] border-[3px] border-white">
                    {project.ticker[0]}
                </div>
            </div>

            {/* Content */}
            <div className="pt-4 px-6 pb-6 flex flex-col flex-grow">

                {/* Title & Desc */}
                <div className="mb-6">
                    <h3 className="font-bold text-xl text-[var(--color-stone-800)] leading-tight mb-2 group-hover:text-[var(--color-primary)] transition-colors">{project.name}</h3>
                    <p className="text-sm text-[var(--color-stone-500)] line-clamp-2 leading-relaxed">
                        {project.description}
                    </p>
                </div>

                {/* Stats - Clean & Minimal */}
                <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-6 border-t border-b border-[var(--color-stone-100)] py-4">
                    <div>
                        <div className="text-[10px] uppercase tracking-wider text-[var(--color-stone-400)] font-bold mb-0.5">Target APY</div>
                        <div className="text-2xl font-bold text-[var(--color-primary)]">{project.apy}</div>
                    </div>
                    <div>
                        <div className="text-[10px] uppercase tracking-wider text-[var(--color-stone-400)] font-bold mb-0.5">Risk</div>
                        <div className="text-lg font-bold text-[var(--color-stone-800)] flex items-center gap-1">
                            {project.riskRating}
                            <ShieldCheck className="w-4 h-4 text-[var(--color-stone-300)]" />
                        </div>
                    </div>
                    <div>
                        <div className="text-[10px] uppercase tracking-wider text-[var(--color-stone-400)] font-bold mb-0.5">Min Invest</div>
                        <div className="text-sm font-bold text-[var(--color-stone-700)]">{project.minInvestment}</div>
                    </div>
                    <div>
                        <div className="text-[10px] uppercase tracking-wider text-[var(--color-stone-400)] font-bold mb-0.5">Term</div>
                        <div className="text-sm font-bold text-[var(--color-stone-700)]">{project.term}</div>
                    </div>
                </div>

                {/* Footer / Action */}
                <div className="mt-auto space-y-4">
                    {/* Progress */}
                    <div>
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--color-stone-400)] mb-1.5">
                            <span>{progress.toFixed(0)}% Funded</span>
                            <span>${project.currentRaise.toLocaleString()}</span>
                        </div>
                        <div className="h-1 bg-[var(--color-stone-100)] rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[var(--color-primary)] rounded-full shadow-[0_0_10px_rgba(29,161,242,0.3)]"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>

                    <Link href={`/discover/${project.id}`} className="block">
                        <Button variant="outline" className="w-full rounded-xl h-10 font-bold border-[var(--color-stone-200)] text-[var(--color-stone-600)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] hover:bg-white transition-all group-hover:shadow-md">
                            View Details
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </div>
        </motion.div>
    )
}
