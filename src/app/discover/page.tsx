"use client"

import { useState } from "react"
import { Navbar } from "@/components/Navbar"
import { ProjectCard, Project } from "@/components/discover/ProjectCard"
import { Search, Filter } from "lucide-react"
import { motion } from "framer-motion"

// Mock Data
const PROJECTS: Project[] = [
    {
        id: "1",
        name: "Blackstone Private Credit Fund",
        ticker: "BCRED",
        description: "Institutional-grade private credit fund focused on senior secured loans to large US companies.",
        apy: "10.3%",
        term: "Open-ended",
        minInvestment: "$100",
        riskRating: "AA",
        assetType: "Private Credit",
        totalRaise: 5000000,
        currentRaise: 3250000,
        status: "Live"
    },
    {
        id: "2",
        name: "Manhattan Commercial Real Estate",
        ticker: "MCRE",
        description: "Fractionalized ownership in a Class-A office building in Midtown Manhattan with long-term leases.",
        apy: "8.5%",
        term: "5 Years",
        minInvestment: "$500",
        riskRating: "A",
        assetType: "Real Estate",
        totalRaise: 2000000,
        currentRaise: 1800000,
        status: "Live"
    },
    {
        id: "3",
        name: "US Treasury Bill Rolling Fund",
        ticker: "USTB",
        description: "Risk-free yield from short-term US Treasury Bills, automatically rolled over upon maturity.",
        apy: "5.2%",
        term: "Liquid",
        minInvestment: "$50",
        riskRating: "AAA",
        assetType: "Treasury",
        totalRaise: 10000000,
        currentRaise: 8500000,
        status: "Live"
    },
    {
        id: "4",
        name: "SpaceX Pre-IPO Equity",
        ticker: "SPX",
        description: "Exclusive access to late-stage private equity in the world's leading aerospace company.",
        apy: "Growth",
        term: "3-5 Years",
        minInvestment: "$1,000",
        riskRating: "BBB",
        assetType: "Private Credit", // Using Private Credit as proxy for Equity for now
        totalRaise: 1000000,
        currentRaise: 150000,
        status: "Upcoming"
    }
]

const FILTERS = ["All", "Private Credit", "Real Estate", "Treasury"]

export default function DiscoverPage() {
    const [activeFilter, setActiveFilter] = useState("All")
    const [searchQuery, setSearchQuery] = useState("")

    const filteredProjects = PROJECTS.filter(project => {
        const matchesFilter = activeFilter === "All" || project.assetType === activeFilter
        const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.ticker.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesFilter && matchesSearch
    })

    return (
        <main className="min-h-screen bg-background selection:bg-[var(--color-primary)] selection:text-white">
            <Navbar />

            <div className="pt-32 pb-20 container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-[var(--color-stone-800)] mb-4"
                    >
                        RWA Launchpad
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-[var(--color-stone-500)] max-w-2xl mx-auto"
                    >
                        Discover institutional-grade real-world assets. Tokenized, compliant, and accessible.
                    </motion.p>
                </div>

                {/* Controls */}
                <div className="max-w-6xl mx-auto mb-10 flex flex-col md:flex-row gap-4 justify-between items-center">
                    {/* Filters */}
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
                        {FILTERS.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${activeFilter === filter
                                    ? "bg-[var(--color-primary)] text-white shadow-md"
                                    : "bg-[var(--color-stone-100)] text-[var(--color-stone-500)] hover:bg-[var(--color-stone-200)]"
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-stone-400)]" />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-[var(--color-stone-50)] border border-[var(--color-stone-200)] rounded-full pl-10 pr-4 py-2 text-sm text-[var(--color-stone-800)] outline-none focus:border-[var(--color-primary)] transition-colors placeholder:text-[var(--color-stone-400)]"
                        />
                    </div>
                </div>

                {/* Grid */}
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ProjectCard project={project} />
                        </motion.div>
                    ))}
                </div>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-20 text-[var(--color-stone-400)]">
                        <Filter className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>No projects found matching your criteria.</p>
                    </div>
                )}
            </div>
        </main>
    )
}
