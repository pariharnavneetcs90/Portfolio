"use client"

import { motion } from "framer-motion"
import { Section } from "@/components/ui/section"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, Globe } from "lucide-react"

export function About() {
    return (
        <Section id="about" className="bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">About Me</h2>
                    <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
                        A results-driven developer with a passion for building scalable solutions                    </p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-2 lg:gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-semibold mb-4">Who I am</h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                            I started my journey in Software development 5 years ago, and since then, I've had the privilege of working at a fast-paced startup and a large corporation. My main focus these days is building accessible, inclusive products and digital experiences for a variety of clients.

                        </p>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                            I combine technical expertise with design sensibilities to create software that not only functions flawlessly but feels great to use.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            With experience at both large corporations and dynamic startups, I combine technical expertise with a problem-solving mindset. I leverage modern tools like AI assistants (ChatGPT, Copilot) to accelerate development and deliver robust solutions.
                        </p>
                    </motion.div>

                    <div className="grid gap-4">
                        <Card className="bg-card/50 backdrop-blur-sm border-primary/10">
                            <CardContent className="p-6 flex items-center gap-4">
                                <div className="p-3 rounded-full bg-primary/10 text-primary">
                                    <Globe className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold">Full-Stack Development</h4>
                                    <p className="text-sm text-muted-foreground">Building end-to-end solutions.</p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="bg-card/50 backdrop-blur-sm border-primary/10">
                            <CardContent className="p-6 flex items-center gap-4">
                                <div className="p-3 rounded-full bg-primary/10 text-primary">
                                    <Code className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold">Clean Code</h4>
                                    <p className="text-sm text-muted-foreground">Maintainable and scalable architecture.</p>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="bg-card/50 backdrop-blur-sm border-primary/10">
                            <CardContent className="p-6 flex items-center gap-4">
                                <div className="p-3 rounded-full bg-primary/10 text-primary">
                                    <Database className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold">Modern Tech Stack</h4>
                                    <p className="text-sm text-muted-foreground">React, Next.js, Node.js, and more.</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </Section>
    )
}
