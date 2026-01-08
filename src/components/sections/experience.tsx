"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/ui/section"
import { Briefcase, Calendar } from "lucide-react"

const experiences = [
    {
        role: "Full Stack Developer (Analyst)",
        company: "GlobalLogic Technologies Limited",
        period: "Jun 2024 – Present",
        description: [
            "Developed and maintained full-stack applications using React.js, Node.js, Express, and MongoDB, supporting scalable and high-performance web solutions.",
            "Improved UI performance by ~40% by optimizing React component rendering, reducing unnecessary re-renders, and implementing efficient state management.",
            "Challenge: Slow page load and UI lag due to heavy component rendering. Solution: Refactored components into reusable modules, applied lazy loading, and optimized API calls.",
            "Integrated REST APIs and ensured smooth frontend–backend communication, reducing data-fetching issues by 30%.",
            "Used ChatGPT and GitHub Copilot to refactor code, improve logic quality, and speed up development by 25–30%.",
            "Challenge: Debugging complex UI and performance issues across browsers. Solution: Used Chrome DevTools and AI-assisted debugging to identify bottlenecks and optimize rendering."
        ],
    },
    {
        role: "Full Stack Developer",
        company: "Parardham Information Technology",
        period: "Jan 2023 – Jun 2024",
        description: [
            "Developed full-stack applications using React.js, Node.js, Express.js, and MongoDB, supporting scalable and maintainable features.",
            "Improved application performance by ~30–35% by optimizing API calls, reducing redundant renders, and improving data handling logic.",
            "Challenge: Slow response time and inefficient API calls affecting performance. Solution: Refactored backend APIs, optimized MongoDB queries, and reduced unnecessary data fetching.",
            "Reduced page load time by ~25% through frontend optimization and better state management.",
            "Challenge: Complex frontend logic causing slow UI updates. Solution: Simplified component structure and used efficient React patterns.",
            "Used ChatGPT and Claude AI to refactor code, improve logic flow, and speed up development by 20–25%."
        ],
    },
    {
        role: "Freelance Software Developer",
        company: "Self-Employed",
        period: "2020 – 2023",
        description: [
            "Worked as a Full Stack Developer delivering end-to-end web and application solutions for multiple clients.",
            "Developed responsive websites and web applications using HTML, CSS, JavaScript, React, and modern UI frameworks.",
            "Built backend systems and REST APIs using Node.js, Express, and database technologies like MongoDB/MySQL.",
            "Designed and implemented frontend interfaces with focus on performance, usability, and mobile responsiveness.",
            "Developed and maintained custom web applications based on client requirements.",
            "Worked on application development, including API integration and backend logic.",
            "Handled complete project lifecycle — requirement analysis, development, testing, deployment, and maintenance.",
            "Optimized applications for speed, scalability, and cross-browser compatibility.",
            "Collaborated directly with clients to gather requirements and deliver solutions on time.",
            "Fixed bugs, improved existing codebases, and enhanced application performance."
        ],
    },
]

export function Experience() {
    return (
        <Section id="experience" className="bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Experience</h2>
                    <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
                        My professional journey and career highlights.
                    </p>
                </motion.div>

                <div className="mx-auto max-w-3xl">
                    <div className="relative border-l border-primary/20 ml-4 md:ml-6 pl-8 md:pl-12 py-4 space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative"
                            >
                                <span className="absolute -left-[41px] md:-left-[57px] flex h-8 w-8 items-center justify-center rounded-full bg-background border border-primary text-primary">
                                    <Briefcase className="h-4 w-4" />
                                </span>
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                                    <h3 className="text-xl font-bold">{exp.role}</h3>
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <Calendar className="mr-1 h-3 w-3" />
                                        {exp.period}
                                    </div>
                                </div>
                                <div className="text-primary font-medium mb-4">{exp.company}</div>
                                <ul className="list-disc ml-4 space-y-2 text-muted-foreground">
                                    {exp.description.map((point, i) => (
                                        <li key={i}>{point}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    )
}
