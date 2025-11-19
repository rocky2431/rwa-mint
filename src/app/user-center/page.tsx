"use client"

import { Navbar } from "@/components/Navbar"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sidebar } from "@/components/user-center/Sidebar"
import { ProfileView } from "@/components/user-center/ProfileView"
import { SocialView } from "@/components/user-center/SocialView"
import { KYCView } from "@/components/user-center/KYCView"
import { SettingsView } from "@/components/user-center/SettingsView"

export default function UserCenterPage() {
    const [activeTab, setActiveTab] = useState("profile")

    return (
        <main className="min-h-screen bg-[var(--color-stone-50)] selection:bg-[var(--color-primary)] selection:text-white overflow-x-hidden">
            <Navbar />

            {/* Background Grain */}
            <div className="fixed inset-0 pointer-events-none opacity-40 z-0"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E")` }}
            />

            <div className="relative z-10 container mx-auto px-4 pt-24 pb-12">
                <div className="flex flex-col md:flex-row gap-8">

                    {/* Left Sidebar */}
                    <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

                    {/* Right Content */}
                    <div className="flex-grow min-w-0">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                            >
                                {activeTab === "profile" && <ProfileView />}
                                {activeTab === "social" && <SocialView />}
                                {activeTab === "kyc" && <KYCView />}
                                {activeTab === "settings" && <SettingsView />}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </main>
    )
}
