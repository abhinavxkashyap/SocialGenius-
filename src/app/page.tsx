"use client";

import { MessageSquare, LayoutTemplate, Hash, Zap } from "lucide-react";
import Link from "next/link";

const stats = [
  { label: "AI Models", value: "GPT-5.2", icon: Zap },
  { label: "Platforms", value: "4+", icon: LayoutTemplate },
  { label: "Tools", value: "4", icon: MessageSquare },
  { label: "Sessions", value: "Unlimited", icon: Zap },
];

const tools = [
  {
    id: "content-ideas",
    name: "Content Ideas",
    description: "Generate viral post ideas tailored to your brand and audience across all platforms.",
    icon: LayoutTemplate,
    badge: "UNLIMITED IDEAS",
    href: "/tools/content-ideas",
  },
  {
    id: "hashtags",
    name: "Hashtag Optimizer",
    description: "Find the perfect mix of trending, niche, and branded hashtags for maximum reach.",
    icon: Hash,
    badge: "MULTI-PLATFORM",
    href: "/tools/hashtags",
  },
];

export default function Dashboard() {
  return (
    <div className="flex flex-col h-full max-w-6xl mx-auto p-8 space-y-12">
      <div className="flex flex-col items-center justify-center pt-12 space-y-6 text-center">
        <h2 className="text-sm font-semibold tracking-widest text-indigo-400 uppercase">
          AI-POWERED
        </h2>
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
          <span className="text-white drop-shadow-sm">Social Media</span>
          <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Intelligence Agent
          </span>
        </h1>
        <p className="max-w-2xl text-lg text-slate-400">
          Your AI-powered command center for content strategy, hashtag research,
          audience analysis, and scheduling optimization.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center p-6 space-y-2 border border-white/5 rounded-2xl bg-[#111827]/50 backdrop-blur"
          >
            <stat.icon className="w-5 h-5 text-slate-500 mb-1" />
            <span className="text-2xl font-bold text-white">{stat.value}</span>
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-white">Agent Tools</h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
          {tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.href}
              className="group flex flex-col p-6 space-y-4 border border-white/5 bg-[#111827]/50 rounded-2xl transition-all duration-300 hover:bg-[#111827] hover:-translate-y-1 hover:border-white/10"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 bg-[#1f2937]/50 rounded-xl group-hover:bg-[#1f2937] transition-colors">
                  <tool.icon className="w-6 h-6 text-indigo-400" />
                </div>
                <span className="px-3 py-1 text-[10px] font-bold tracking-wider text-indigo-400 bg-indigo-500/10 rounded-full uppercase">
                  {tool.badge}
                </span>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">{tool.name}</h4>
                <p className="text-sm text-slate-400 leading-relaxed min-h-[40px]">
                  {tool.description}
                </p>
              </div>
              <div className="flex items-center text-sm font-semibold text-indigo-400 mt-auto pt-4 border-t border-white/5 group-hover:border-white/10">
                Get started <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
