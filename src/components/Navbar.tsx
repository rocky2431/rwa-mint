"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Wallet, User, ChevronDown } from "lucide-react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function Navbar() {
    const [isPresaleOpen, setIsPresaleOpen] = useState(false)

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--color-stone-200)] stone-glass">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group mr-8">
                    <div className="w-8 h-8 bg-[var(--color-primary)] rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm transition-transform group-hover:scale-105">
                        P
                    </div>
                    <span className="text-xl font-bold tracking-tight text-[var(--color-stone-800)]">
                        Paimon
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-8 flex-1">
                    <Link
                        href="/liquidity"
                        className="text-sm font-medium text-[var(--color-stone-500)] hover:text-[var(--color-primary)] transition-colors"
                    >
                        Liquidity
                    </Link>
                    <Link
                        href="/usdp"
                        className="text-sm font-medium text-[var(--color-stone-500)] hover:text-[var(--color-primary)] transition-colors"
                    >
                        USDP
                    </Link>
                    <Link
                        href="/governance"
                        className="text-sm font-medium text-[var(--color-stone-500)] hover:text-[var(--color-primary)] transition-colors"
                    >
                        Governance
                    </Link>
                    <Link
                        href="/discover"
                        className="text-sm font-medium text-[var(--color-stone-500)] hover:text-[var(--color-primary)] transition-colors"
                    >
                        Discover
                    </Link>

                    <div
                        className="relative"
                        onMouseEnter={() => setIsPresaleOpen(true)}
                        onMouseLeave={() => setIsPresaleOpen(false)}
                    >
                        <button
                            className="flex items-center gap-1 text-sm font-medium text-[var(--color-primary)] transition-colors"
                        >
                            Presale <ChevronDown className="w-4 h-4" />
                        </button>

                        <AnimatePresence>
                            {isPresaleOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute top-full left-0 mt-2 w-48 bg-[var(--color-stone-50)] border border-[var(--color-stone-200)] rounded-xl shadow-xl overflow-hidden py-2"
                                >
                                    <Link
                                        href="/presale/mint"
                                        className="block px-4 py-2 text-sm text-[var(--color-stone-800)] hover:bg-[var(--color-stone-200)] transition-colors"
                                    >
                                        Mint
                                    </Link>
                                    <Link
                                        href="/presale/bonds"
                                        className="block px-4 py-2 text-sm text-[var(--color-stone-800)] hover:bg-[var(--color-stone-200)] transition-colors"
                                    >
                                        My Bonds
                                    </Link>
                                    <Link
                                        href="/tasks"
                                        className="block px-4 py-2 text-sm text-[var(--color-stone-800)] hover:bg-[var(--color-stone-200)] transition-colors"
                                    >
                                        Tasks
                                    </Link>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </nav>

                <div className="flex items-center gap-3">
                    <Link href="/user-center">
                        <Button variant="outline" size="sm" className="gap-2 hidden sm:flex border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10">
                            <User className="w-4 h-4" />
                            User Center
                        </Button>
                    </Link>
                    <Button variant="default" size="sm" className="gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-white border-none shadow-md">
                        <Wallet className="w-4 h-4" />
                        0x9046...E62F
                    </Button>
                </div>
            </div>
        </header>
    )
}
