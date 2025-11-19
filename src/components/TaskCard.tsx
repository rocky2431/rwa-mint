import { Button } from "@/components/ui/button"
import { Twitter, Send, CheckCircle2 } from "lucide-react"

interface TaskCardProps {
    platform: "twitter" | "telegram"
    title: string
    description: string
    reward: string
    status: "pending" | "completed"
}

export function TaskCard({ platform, title, description, reward, status }: TaskCardProps) {
    const isCompleted = status === "completed"

    return (
        <div className={`stone-card rounded-2xl p-6 flex flex-col h-full ${isCompleted ? 'opacity-75' : ''}`}>
            <div className="flex justify-between items-start mb-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${platform === "twitter" ? "bg-[#1DA1F2]/10 text-[#1DA1F2]" : "bg-[#0088cc]/10 text-[#0088cc]"
                    }`}>
                    {platform === "twitter" ? <Twitter className="w-5 h-5" /> : <Send className="w-5 h-5" />}
                </div>
                <div className="bg-[var(--color-stone-200)] text-[var(--color-stone-800)] px-2 py-1 rounded-md text-xs font-bold">
                    +{reward} APY
                </div>
            </div>

            <h3 className="font-bold text-[var(--color-stone-800)] mb-2">{title}</h3>
            <p className="text-sm text-[var(--color-stone-500)] mb-6 flex-grow">{description}</p>

            {isCompleted ? (
                <Button variant="outline" className="w-full gap-2 cursor-default border-green-500 text-green-600 bg-green-50 hover:bg-green-50">
                    <CheckCircle2 className="w-4 h-4" /> Completed
                </Button>
            ) : (
                <Button className="w-full shadow-sm">
                    {platform === "twitter" ? "Go to Twitter" : "Join Telegram"}
                </Button>
            )}
        </div>
    )
}
