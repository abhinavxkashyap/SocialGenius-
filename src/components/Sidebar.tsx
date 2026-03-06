"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Lightbulb,
    Hash,
    MessageCircle,
    Calendar,
    Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Content Ideas", href: "/tools/content-ideas", icon: Lightbulb },
    { name: "Hashtag Optimizer", href: "/tools/hashtags", icon: Hash },
    { name: "Comment Analysis", href: "/tools/comment-analysis", icon: MessageCircle },
    { name: "Post Scheduling", href: "/tools/scheduling", icon: Calendar },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full w-64 flex-col gap-6 border-r border-[#1f2937]/50 bg-[#0b0e14] px-4 py-6">
            <div className="flex items-center gap-3 px-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400">
                    <Zap className="h-5 w-5" />
                </div>
                <div>
                    <h1 className="text-lg font-bold text-white tracking-tight leading-tight">SocialGenius</h1>
                    <p className="text-[10px] uppercase font-semibold tracking-wider text-muted-foreground text-slate-400">AI Agent</p>
                </div>
            </div>

            <nav className="flex flex-1 flex-col gap-1 mt-4">
                {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                                isActive
                                    ? "bg-indigo-500/10 text-indigo-400"
                                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "h-4 w-4 shrink-0 transition-colors duration-200",
                                    isActive ? "text-indigo-400" : "text-slate-400 group-hover:text-current"
                                )}
                            />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto items-center px-4 py-4 text-xs font-medium text-slate-500">
                Powered by GPT-5.2
            </div>
        </div>
    );
}
