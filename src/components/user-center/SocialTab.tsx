"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Twitter, MessageCircle, Send, Link as LinkIcon, CheckCircle2 } from "lucide-react"

const SOCIALS = [
    {
        id: "twitter",
        name: "X (Twitter)",
        icon: Twitter,
        color: "bg-black text-white",
        status: "Unbound",
        description: "Bind to participate in social tasks and airdrops."
    },
    {
        id: "discord",
        name: "Discord",
        icon: MessageCircle,
        color: "bg-[#5865F2] text-white",
        status: "Bound",
        username: "rocky#1234",
        description: "Join our community server for exclusive roles."
    },
    {
        id: "telegram",
        name: "Telegram",
        icon: Send,
        color: "bg-[#0088cc] text-white",
        status: "Unbound",
        description: "Receive instant notifications and alerts."
    }
]

export function SocialTab() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-orange-600 font-bold text-xs">!</span>
                </div>
                <p className="text-sm text-orange-800">
                    Bind your social media accounts to unlock exclusive rewards, participate in community governance, and enhance your account security.
                </p>
            </div>

            <div className="grid gap-4">
                {SOCIALS.map((social) => (
                    <div key={social.id} className="bg-white rounded-3xl p-6 border border-[var(--color-stone-200)] flex flex-col md:flex-row items-center gap-6 shadow-sm hover:shadow-md transition-shadow">
                        <div className={`w-16 h-16 rounded-2xl ${social.color} flex items-center justify-center shadow-lg`}>
                            <social.icon className="w-8 h-8" />
                        </div>

                        <div className="flex-grow text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-3 mb-1">
                                <h3 className="font-bold text-lg text-[var(--color-stone-800)]">{social.name}</h3>
                                {social.status === "Bound" ? (
                                    <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-bold border border-green-200 flex items-center gap-1">
                                        <CheckCircle2 className="w-3 h-3" /> Bound
                                    </span>
                                ) : (
                                    <span className="px-2 py-0.5 rounded-full bg-[var(--color-stone-100)] text-[var(--color-stone-500)] text-[10px] font-bold border border-[var(--color-stone-200)]">
                                        Not Bound
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-[var(--color-stone-500)]">{social.description}</p>
                        </div>

                        {social.status === "Bound" ? (
                            <div className="flex items-center gap-2 bg-[var(--color-stone-50)] px-4 py-2 rounded-xl border border-[var(--color-stone-200)]">
                                <span className="text-sm font-bold text-[var(--color-stone-600)]">@{social.username}</span>
                                <Button variant="ghost" size="sm" className="h-8 text-red-500 hover:text-red-600 hover:bg-red-50">
                                    Unbind
                                </Button>
                            </div>
                        ) : (
                            <Button className="w-full md:w-auto gap-2 shadow-md">
                                <LinkIcon className="w-4 h-4" /> Connect
                            </Button>
                        )}
                    </div>
                ))}
            </div>
        </motion.div>
    )
}
