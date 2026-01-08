"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/ui/section"
import { Badge } from "@/components/ui/badge"

const skills = {
    Frontend: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "Bootstrap", "Material UI"],
    Backend: ["Node.js", "Express.js", "Java", "Spring Boot", "RESTful APIs"],
    Database: ["MongoDB", "MySQL", "SQLite"],
    "AI & Developer Tools": ["Copilot", "Claude AI", "Anti-Gravity AI", "ChatGPT"],
    "Other Tools": ["Git", "GitHub", "Figma", "Responsive Design", "Cross-Browser Compatibility"],
}

export function Skills() {
    return (
        <Section id="skills">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Skills</h2>
                    <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
                        A comprehensive technology stack for modern web development.
                    </p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {Object.entries(skills).map(([category, items], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="rounded-xl border bg-card text-card-foreground shadow p-6"
                        >
                            <h3 className="font-semibold text-lg mb-4 text-primary">{category}</h3>
                            <div className="flex flex-wrap gap-2">
                                {items.map((skill) => (
                                    <Badge key={skill} variant="secondary">
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    )
}
