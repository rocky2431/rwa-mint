"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Minus, Info } from "lucide-react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

export function MintCard() {
    const [quantity, setQuantity] = useState(1)
    const price = 1000
    const apy = "5.2%"

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-md mx-auto stone-card rounded-3xl p-6 sm:p-8"
        >
            {/* Card Header / Preview */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-8 shadow-md border border-[var(--color-stone-200)] bg-[var(--color-stone-100)] group">
                <Image
                    src="/nft-preview.jpg"
                    alt="RWA Vault NFT"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                />

                {/* Subtle Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Status Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[var(--color-primary)] shadow-sm flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    LIVE
                </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6 mb-8">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold text-[var(--color-stone-800)]">Treasury Bill Fund</h2>
                        <p className="text-sm text-[var(--color-stone-500)]">Series A • 2024</p>
                    </div>
                    <div className="text-right">
                        <div className="text-sm text-[var(--color-stone-500)]">Current APY</div>
                        <div className="text-xl font-bold text-green-600 flex items-center justify-end gap-1">
                            {apy} <Info className="w-4 h-4 text-[var(--color-stone-400)]" />
                        </div>
                    </div>
                </div>

                <div className="p-4 rounded-xl bg-[var(--color-stone-50)] border border-[var(--color-stone-200)] space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-[var(--color-stone-500)]">Price per Share</span>
                        <span className="font-medium text-[var(--color-stone-800)]">{price} USDC</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-[var(--color-stone-500)]">Min. Investment</span>
                        <span className="font-medium text-[var(--color-stone-800)]">1000 USDC</span>
                    </div>
                </div>
            </div>

            {/* Mint Controls */}
            <div className="space-y-6">
                <div className="flex items-center justify-between bg-[var(--color-stone-50)] rounded-full p-2 border border-[var(--color-stone-200)]">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[var(--color-stone-200)] text-[var(--color-stone-800)] transition-colors"
                    >
                        <Minus className="w-4 h-4" />
                    </motion.button>
                    <span className="font-bold text-lg w-12 text-center text-[var(--color-stone-800)]">
                        <AnimatePresence mode="wait">
                            <motion.span
                                key={quantity}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.1 }}
                                className="block"
                            >
                                {quantity}
                            </motion.span>
                        </AnimatePresence>
                    </span>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-[var(--color-stone-200)] text-[var(--color-stone-800)] transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                    </motion.button>
                </div>

                <div className="space-y-3">
                    <div className="flex justify-between text-sm px-2">
                        <span className="text-[var(--color-stone-500)]">Total</span>
                        <span className="font-bold text-lg text-[var(--color-stone-800)]">{(price * quantity).toLocaleString()} USDC</span>
                    </div>
                    <Button className="w-full h-12 text-lg shadow-md" size="lg">
                        Mint Assets
                    </Button>
                    <p className="text-xs text-center text-[var(--color-stone-400)]">
                        By minting, you agree to the <a href="#" className="underline hover:text-[var(--color-primary)]">Terms of Service</a>
                    </p>
                </div>
            </div>
        </motion.div>
    )
}
