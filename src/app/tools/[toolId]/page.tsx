import { ChatInterface } from "@/components/ChatInterface";
import { notFound } from "next/navigation";

// Centralized configuration for different tools
const toolConfigs: Record<string, any> = {
    "content-ideas": {
        title: "Content Ideas",
        iconName: "Lightbulb",
        description: "Generate viral post ideas tailored to your brand and audience.",
        placeholder: "Describe your brand or topic (e.g., 'Eco-friendly water bottles')...",
        samplePrompts: [
            { id: "1", text: "Give me 5 Instagram Reel ideas for a new AI coding assistant." },
            { id: "2", text: "Create a 3-part LinkedIn post series about remote work productivity." },
            { id: "3", text: "Write an engaging Twitter thread about the future of Next.js." },
            { id: "4", text: "Generate 3 TikTok hook scripts for a personal finance app." },
        ],
        mockResponsePrefix: "Here are some top-tier content ideas based on your prompt:\n\n",
    },
    "hashtags": {
        title: "Hashtag Optimizer",
        iconName: "Hash",
        description: "Find the perfect mix of trending, niche, and branded hashtags.",
        placeholder: "Enter your post topic or existing description...",
        samplePrompts: [
            { id: "1", text: "Give me 10 trending hashtags for a tech conference." },
            { id: "2", text: "Find niche hashtags for a vegan bakery in London." },
            { id: "3", text: "What are the best hashtags for B2B SaaS marketing?" },
            { id: "4", text: "Hashtags for a fitness transformation post on Instagram." },
        ],
        mockResponsePrefix: "I've analyzed the trends. Here's your optimized hashtag strategy:\n\n",
    },
    "comment-analysis": {
        title: "Comment Analysis",
        iconName: "MessageCircle",
        description: "Analyze sentiment and extract actionable insights from comments.",
        placeholder: "Paste comments or mention the topic you want to analyze...",
        samplePrompts: [
            { id: "1", text: "Analyze sentiment for the words: 'Love it!', 'Terrible support', 'Works okay'." },
            { id: "2", text: "Identify common feature requests from productivity app users." },
        ],
        mockResponsePrefix: "Here's the sentiment analysis breakdown:\n\n",
    },
    "scheduling": {
        title: "Post Scheduling Strategy",
        iconName: "Calendar",
        description: "Optimize your posting schedule for maximum audience reach.",
        placeholder: "Describe your audience and timezone...",
        samplePrompts: [
            { id: "1", text: "When is the best time to post B2B content on LinkedIn in EST?" },
            { id: "2", text: "Create a 1-week posting calendar for a lifestyle YouTuber." },
        ],
        mockResponsePrefix: "Based on algorithmic trends, here is your posting strategy:\n\n",
    }
};

export default async function ToolPage({
    params,
}: {
    params: Promise<{ toolId: string }>
}) {
    const { toolId } = await params;
    const config = toolConfigs[toolId];

    if (!config) {
        notFound();
    }

    return (
        <ChatInterface
            title={config.title}
            icon={config.icon}
            description={config.description}
            placeholder={config.placeholder}
            samplePrompts={config.samplePrompts}
            mockResponsePrefix={config.mockResponsePrefix}
        />
    );
}
