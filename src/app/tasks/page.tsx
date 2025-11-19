import { Navbar } from "@/components/Navbar"
import { TaskCard } from "@/components/TaskCard"

export default function TasksPage() {
    const tasks = [
        {
            platform: "twitter" as const,
            title: "Follow @RWAMint on Twitter",
            description: "Stay updated with the latest news and announcements.",
            reward: "1.0%",
            status: "completed" as const,
        },
        {
            platform: "telegram" as const,
            title: "Join Community Telegram",
            description: "Join the conversation with other investors.",
            reward: "1.0%",
            status: "pending" as const,
        },
        {
            platform: "twitter" as const,
            title: "Retweet Pinned Post",
            description: "Spread the word about RWA Mint to your followers.",
            reward: "0.5%",
            status: "pending" as const,
        },
        {
            platform: "twitter" as const,
            title: "Like our latest post",
            description: "Show some love to our latest update.",
            reward: "0.5%",
            status: "pending" as const,
        },
    ]

    const completedCount = tasks.filter(t => t.status === "completed").length
    const progress = (completedCount / tasks.length) * 100

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            <div className="pt-32 pb-20 container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-12 text-center">
                        <h1 className="text-4xl font-bold text-[var(--color-stone-800)] mb-4">Task Dashboard</h1>
                        <p className="text-[var(--color-stone-500)]">Complete tasks to boost your NFT yield permanently.</p>
                    </div>

                    {/* Progress Section */}
                    <div className="stone-card p-8 rounded-3xl mb-12">
                        <div className="flex justify-between items-end mb-4">
                            <div>
                                <h2 className="text-xl font-bold text-[var(--color-stone-800)]">Your Progress</h2>
                                <p className="text-sm text-[var(--color-stone-500)]">{completedCount} / {tasks.length} Tasks Completed</p>
                            </div>
                            <div className="text-2xl font-bold text-[var(--color-primary)]">{progress}%</div>
                        </div>
                        <div className="w-full h-3 bg-[var(--color-stone-200)] rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[var(--color-primary)] transition-all duration-1000 ease-out"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>

                    {/* Tasks Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {tasks.map((task, i) => (
                            <TaskCard key={i} {...task} />
                        ))}
                    </div>
                </div>
            </div>
        </main>
    )
}
