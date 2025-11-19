"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Bell, Globe, Moon, ShieldAlert } from "lucide-react"
import { useState } from "react"

export function SettingsTab() {
    const [notifications, setNotifications] = useState(true)

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="bg-white rounded-3xl border border-[var(--color-stone-200)] overflow-hidden">
                <div className="p-6 border-b border-[var(--color-stone-100)]">
                    <h3 className="font-bold text-lg text-[var(--color-stone-800)]">Preferences</h3>
                </div>

                <div className="divide-y divide-[var(--color-stone-100)]">
                    {/* Notifications */}
                    <div className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                <Bell className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-[var(--color-stone-800)]">Notifications</p>
                                <p className="text-sm text-[var(--color-stone-500)]">Receive alerts about liquidations and rewards</p>
                            </div>
                        </div>
                        <div
                            className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${notifications ? "bg-[var(--color-primary)]" : "bg-[var(--color-stone-300)]"}`}
                            onClick={() => setNotifications(!notifications)}
                        >
                            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${notifications ? "translate-x-6" : "translate-x-0"}`} />
                        </div>
                    </div>

                    {/* Language */}
                    <div className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                                <Globe className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-[var(--color-stone-800)]">Language</p>
                                <p className="text-sm text-[var(--color-stone-500)]">English (US)</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm">Change</Button>
                    </div>

                    {/* Theme */}
                    <div className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-stone-100 text-[var(--color-stone-600)] flex items-center justify-center">
                                <Moon className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-[var(--color-stone-800)]">Theme</p>
                                <p className="text-sm text-[var(--color-stone-500)]">Divine Stone (Light)</p>
                            </div>
                        </div>
                        <Button variant="outline" size="sm" disabled>Locked</Button>
                    </div>
                </div>
            </div>

            <div className="bg-red-50 rounded-3xl border border-red-100 p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                    <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="flex-grow">
                    <h3 className="font-bold text-red-800 mb-1">Danger Zone</h3>
                    <p className="text-sm text-red-600 mb-4">Irreversible actions related to your account data.</p>
                    <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-100 hover:text-red-700 hover:border-red-300">
                        Delete Account Data
                    </Button>
                </div>
            </div>
        </motion.div>
    )
}
