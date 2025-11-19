"use client"

import { motion } from "framer-motion"
import { Bell, Globe, Moon, ChevronRight, ShieldAlert } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { useState } from "react"

export function SettingsView() {
    const [notifications, setNotifications] = useState(true)

    return (
        <div className="space-y-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-3xl font-bold text-[var(--color-stone-800)] mb-2">Settings</h2>
                <p className="text-[var(--color-stone-500)]">Manage your preferences and account security.</p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-[2rem] border border-[var(--color-stone-200)] shadow-xl overflow-hidden"
            >
                <div className="divide-y divide-[var(--color-stone-100)]">

                    {/* Notification Item */}
                    <div className="p-6 flex items-center justify-between hover:bg-[var(--color-stone-50)] transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-[var(--color-stone-100)] text-[var(--color-stone-600)] flex items-center justify-center">
                                <Bell className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-[var(--color-stone-800)]">Push Notifications</h3>
                                <p className="text-sm text-[var(--color-stone-500)]">Alerts for rewards and liquidations</p>
                            </div>
                        </div>
                        <Switch checked={notifications} onCheckedChange={setNotifications} />
                    </div>

                    {/* Language Item */}
                    <div className="p-6 flex items-center justify-between hover:bg-[var(--color-stone-50)] transition-colors cursor-pointer group">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-[var(--color-stone-100)] text-[var(--color-stone-600)] flex items-center justify-center">
                                <Globe className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-[var(--color-stone-800)]">Language</h3>
                                <p className="text-sm text-[var(--color-stone-500)]">English (US)</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-[var(--color-stone-400)] group-hover:text-[var(--color-stone-600)] transition-colors">
                            <span className="text-sm font-medium">Change</span>
                            <ChevronRight className="w-5 h-5" />
                        </div>
                    </div>

                    {/* Theme Item */}
                    <div className="p-6 flex items-center justify-between hover:bg-[var(--color-stone-50)] transition-colors cursor-pointer group">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-[var(--color-stone-100)] text-[var(--color-stone-600)] flex items-center justify-center">
                                <Moon className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold text-[var(--color-stone-800)]">Appearance</h3>
                                <p className="text-sm text-[var(--color-stone-500)]">Divine Stone (Light)</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-[var(--color-stone-400)] group-hover:text-[var(--color-stone-600)] transition-colors">
                            <span className="text-sm font-medium">Auto</span>
                            <ChevronRight className="w-5 h-5" />
                        </div>
                    </div>

                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-red-50 rounded-[2rem] border border-red-100 p-8 flex items-start gap-6"
            >
                <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0 shadow-sm">
                    <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-red-900 mb-2">Danger Zone</h3>
                    <p className="text-red-700 mb-6">Irreversible actions related to your account data and privacy.</p>
                    <button className="px-6 py-3 rounded-xl bg-white border border-red-200 text-red-600 font-bold hover:bg-red-50 transition-colors shadow-sm">
                        Delete Account Data
                    </button>
                </div>
            </motion.div>
        </div>
    )
}
