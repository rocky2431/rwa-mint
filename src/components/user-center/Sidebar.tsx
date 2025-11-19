"use client"

import { motion } from "framer-motion"
import { User, Share2, ShieldCheck, Settings, LogOut } from "lucide-react"

const NAV_ITEMS = [
    { id: "profile", label: "Overview", icon: User },
    { id: "social", label: "Identity", icon: Share2 },
    { id: "kyc", label: "Verification", icon: ShieldCheck },
    { id: "settings", label: "Settings", icon: Settings },
]

interface SidebarProps {
    activeTab: string
    setActiveTab: (tab: string) => void
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
    return (
        <motion.aside
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="w-full md:w-64 bg-white/80 backdrop-blur-xl border border-[var(--color-stone-200)] rounded-[2rem] p-6 flex flex-col h-[calc(100vh-8rem)] sticky top-24 shadow-xl"
        >
            {/* User Mini Profile */}
            <div className="flex items-center gap-4 mb-10 px-2">
                <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] shadow-lg flex items-center justify-center text-white font-bold text-xl ring-4 ring-[var(--color-primary)]/20">
                    U
                </div>
                <div>
                    <h3 className="font-bold text-[var(--color-stone-800)]">Web3 User</h3>
                    <p className="text-xs text-[var(--color-stone-500)] font-mono">0x90...E62F</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-grow space-y-2">
                {NAV_ITEMS.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 relative overflow-hidden group ${activeTab === item.id
                            ? "text-[var(--color-primary)] bg-[var(--color-primary)]/5"
                            : "text-[var(--color-stone-500)] hover:text-[var(--color-stone-800)] hover:bg-[var(--color-stone-100)]"
                            }`}
                    >
                        {activeTab === item.id && (
                            <motion.div
                                layoutId="activeSidebar"
                                className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--color-primary)] rounded-r-full"
                            />
                        )}
                        <item.icon className={`w-5 h-5 transition-colors ${activeTab === item.id ? "text-[var(--color-primary)]" : "group-hover:text-[var(--color-stone-800)]"}`} />
                        {item.label}
                    </button>
                ))}
            </nav>

            {/* Logout */}
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-colors mt-auto">
                <LogOut className="w-5 h-5" />
                Disconnect
            </button>
        </motion.aside>
    )
}
