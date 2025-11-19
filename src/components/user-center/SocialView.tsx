"use client"

import { motion } from "framer-motion"
import { Twitter, MessageCircle, Send, CheckCircle2, Link as LinkIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

const SOCIALS = [
    {
        id: "twitter",
        name: "X (Twitter)",
        icon: Twitter,
        bg: "bg-black",
        text: "text-white",
        status: "Unbound",
        desc: "Connect for social airdrops"
    },
    {
        id: "discord",
        name: "Discord",
        icon: MessageCircle,
        bg: "bg-[#5865F2]",
        text: "text-white",
        status: "Bound",
        username: "@rocky_dev",
        desc: "Access exclusive channels"
    },
    {
        id: "telegram",
        name: "Telegram",
        icon: Send,
        bg: "bg-[#0088cc]",
        text: "text-white",
        status: "Unbound",
        desc: "Get instant alerts"
    }
]

export function SocialView() {
    return (
        <div className="space-y-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-3xl font-bold text-[var(--color-stone-800)] mb-2">Digital Identity</h2>
                <p className="text-[var(--color-stone-500)]">Connect your social accounts to build your on-chain reputation.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SOCIALS.map((social, index) => (
                    <motion.div
                        key={social.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`relative h-64 rounded-[2rem] p-6 flex flex-col justify-between overflow-hidden shadow-xl group hover:shadow-2xl transition-all duration-500 ${social.bg} ${social.text}`}
                    >
                        {/* Background Pattern */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

                        <div className="relative z-10 flex justify-between items-start">
                            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/10">
                                <social.icon className="w-6 h-6" />
                            </div>
                            {social.status === "Bound" ? (
                                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold border border-white/20 flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3" /> Bound
                                </span>
                            ) : (
                                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold border border-white/10">
                                    Unbound
                                </span>
                            )}
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold mb-1">{social.name}</h3>
                            <p className="text-white/70 text-sm mb-6">{social.desc}</p>

                            {social.status === "Bound" ? (
                                <div className="flex items-center justify-between bg-white/10 rounded-xl p-3 backdrop-blur-md border border-white/10">
                                    <span className="font-mono text-sm">{social.username}</span>
                                    <button className="text-xs font-bold hover:text-red-300 transition-colors">Unbind</button>
                                </div>
                            ) : (
                                <Button className="w-full bg-white text-black hover:bg-white/90 border-none font-bold">
                                    <LinkIcon className="w-4 h-4 mr-2" /> Connect
                                </Button>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
