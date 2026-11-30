import React from "react";
import { Database, Layout, Server, Terminal, Brain } from "lucide-react";
import { motion } from "motion/react";

function SkillsSection() {
    const skillCategories = [
        {
            title: "Backend Development",
            icon: <Server className="w-5 h-5" />,
            textColor: "text-accent",
            badgeBg: "bg-accent-soft border-line",
            skills: [
                "Node.js",
                "Express.js",
                "Python",
                "FastAPI",
                "REST APIs",
                "WebSockets (Socket.io)",
                "GraphQL",
                "gRPC",
                "MongoDB",
                "PostgreSQL",
                "Redis",
            ],
        },
        {
            title: "Frontend Development",
            icon: <Layout className="w-5 h-5" />,
            textColor: "text-accent",
            badgeBg: "bg-accent-soft border-line",
            skills: ["JavaScript", "TypeScript", "React.js", "React Native", "Next.js", "Tailwind CSS"],
        },
        {
            title: "Cloud & DevOps",
            icon: <Terminal className="w-5 h-5" />,
            textColor: "text-accent",
            badgeBg: "bg-accent-soft border-line",
            skills: ["AWS", "Nginx", "Docker", "CI/CD", "Linux (CLI)"],
        },
        {
            title: "AI & Retrieval Systems",
            icon: <Brain className="w-5 h-" />,
            textColor: "text-accent",
            badgeBg: "bg-accent-soft border-line",
            skills: ["OpenAI SDK", "Agent SDK", "RAG", "Vector DB", "Graph memory (Neo4j)", "LangChain", "LangGraph"],
        },
    ];

    return (
        <section
            id="skills"
            aria-label="Skills & Expertise"
            className="max-w-7xl mx-auto px-4 pt-16 pb-20 bg-transparent scroll-mt-20"
        >
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-4xl text-center sm:text-5xl md:text-6xl font-bold text-paper text-balance leading-tight"
            >
                Skills & Expertise
            </motion.h2>

            <div className="flex flex-col gap-6 mt-12 max-w-5xl mx-auto">
                {skillCategories.map((category, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 py-5 border-b border-zinc-800/60 last:border-0"
                    >
                        <div className="flex items-center gap-3 w-[18rem] shrink-0">
                            <div className="p-2 rounded-xl bg-surface border border-zinc-800 text-highlight">{category.icon}</div>
                            <h3 className="text-xl font-semibold text-paper text-balance">{category.title}</h3>
                        </div>

                        <div className="flex flex-wrap gap-2 items-center">
                            {category.skills.map((skill, skillIndex) => (
                                <span
                                    key={skillIndex}
                                    className={`px-3 py-1 rounded-lg text-md font-medium border ${category.badgeBg} ${category.textColor}`}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

export default SkillsSection;
