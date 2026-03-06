"use client";

import { useState, useRef, useEffect } from "react";
import { Send, User, Bot, Sparkles, Lightbulb, Hash, MessageCircle, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

const IconMap: Record<string, React.ElementType> = {
    Lightbulb,
    Hash,
    MessageCircle,
    Calendar,
};

interface SamplePrompt {
    id: string;
    text: string;
}

interface Message {
    id: string;
    role: "user" | "ai";
    content: string;
}

interface ChatInterfaceProps {
    title: string;
    iconName: string;
    description: string;
    placeholder: string;
    samplePrompts: SamplePrompt[];
    mockResponsePrefix?: string;
}

export function ChatInterface({
    title,
    iconName,
    description,
    placeholder,
    samplePrompts,
    mockResponsePrefix = "Here's what I generated based on your request:\n\n",
}: ChatInterfaceProps) {
    const Icon = IconMap[iconName] || Lightbulb;

    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = (text: string) => {
        if (!text.trim()) return;

        // Add user message
        const userMsg: Message = { id: Date.now().toString(), role: "user", content: text };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // Simulate AI response delay
        setTimeout(() => {
            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "ai",
                content: `${mockResponsePrefix}**Simulated Result for:** "${text}"\n\n1. Example output 1\n2. Example output 2\n3. Example output 3\n\n*This is a mocked response since no API key is provided.*`,
            };
            setMessages((prev) => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="flex flex-col h-full bg-[#0b0e14]">
            {/* Header */}
            <div className="flex-none p-6 border-b border-white/5 flex items-center gap-4 bg-[#0b0e14]/80 backdrop-blur-sm sticky top-0 z-10 w-full">
                <div className="p-3 bg-indigo-500/10 rounded-xl">
                    <Icon className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-white tracking-tight">{title}</h2>
                    <p className="text-sm text-slate-400">{description}</p>
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
                <div className="max-w-4xl mx-auto flex flex-col gap-6">
                    {messages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center my-12 opacity-80 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <div className="p-6 bg-[#111827] border border-white/5 rounded-full mb-6 relative">
                                <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-xl animate-pulse"></div>
                                <Icon className="w-12 h-12 text-indigo-400 relative z-10" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Welcome to {title}</h3>
                            <p className="text-slate-400 mb-8 max-w-lg text-center leading-relaxed">
                                Start typing below or choose one of the sample prompts to get started.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                {samplePrompts.map((prompt) => (
                                    <button
                                        key={prompt.id}
                                        onClick={() => handleSend(prompt.text)}
                                        className="flex text-left p-4 rounded-xl border border-white/5 bg-[#1f2937]/30 hover:bg-[#1f2937] hover:border-white/10 transition-all duration-300 group"
                                    >
                                        <Sparkles className="w-5 h-5 text-indigo-400 mr-3 shrink-0 flex-none opacity-50 group-hover:opacity-100 transition-opacity" />
                                        <span className="text-sm text-slate-300 group-hover:text-white leading-snug">{prompt.text}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6 pb-20">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={cn(
                                        "flex gap-4 p-5 rounded-2xl max-w-[85%] animate-in fade-in slide-in-from-bottom-2 duration-300",
                                        msg.role === "user"
                                            ? "bg-indigo-600/20 border border-indigo-500/20 ml-auto"
                                            : "bg-[#111827] border border-white/5 mr-auto"
                                    )}
                                >
                                    <div className={cn(
                                        "shrink-0 w-8 h-8 rounded-full flex items-center justify-center -mt-1",
                                        msg.role === "user" ? "bg-indigo-500" : "bg-purple-600/20 border border-purple-500/30"
                                    )}>
                                        {msg.role === "user" ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-purple-400" />}
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <p className="text-sm font-semibold text-slate-200">{msg.role === "user" ? "You" : "SocialGenius"}</p>
                                        <div className="text-[15px] leading-relaxed text-slate-300 whitespace-pre-wrap">
                                            {msg.content}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {isTyping && (
                                <div className="flex gap-4 p-5 rounded-2xl max-w-[85%] bg-[#111827] border border-white/5 mr-auto animate-in fade-in zoom-in-95 duration-200">
                                    <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-purple-600/20 border border-purple-500/30 -mt-1">
                                        <Bot className="w-4 h-4 text-purple-400" />
                                    </div>
                                    <div className="flex items-center gap-1.5 h-6">
                                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>
            </div>

            {/* Input Area */}
            <div className="flex-none p-6 border-t border-white/5 bg-[#0b0e14]/90 backdrop-blur-md">
                <div className="max-w-4xl mx-auto relative group">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSend(input);
                            }
                        }}
                        placeholder={placeholder}
                        className="w-full bg-[#111827] border border-white/10 rounded-2xl py-4 pl-5 pr-14 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none h-[60px] max-h-[200px] overflow-hidden transition-all shadow-sm block leading-normal"
                        rows={1}
                        style={{ minHeight: '60px' }}
                    />
                    <button
                        onClick={() => handleSend(input)}
                        disabled={!input.trim() || isTyping}
                        className="absolute right-2 top-2 p-2.5 rounded-xl bg-indigo-600 text-white disabled:opacity-50 disabled:bg-slate-700 hover:bg-indigo-500 transition-colors flex items-center justify-center"
                    >
                        <Send className="w-4 h-4 translate-x-[-1px] translate-y-[1px]" />
                    </button>
                </div>
                <p className="text-center text-xs text-slate-500 mt-3 font-medium tracking-wide">
                    AI may produce inaccurate information. Please verify before publishing.
                </p>
            </div>
        </div>
    );
}
