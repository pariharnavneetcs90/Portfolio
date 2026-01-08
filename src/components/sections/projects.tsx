import { getRepos } from "@/lib/github"
import { Section } from "@/components/ui/section"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Star, ExternalLink } from "lucide-react"
import Link from "next/link"

export async function Projects() {
    // Fetching repos for user 'pariharnavneetcs90'
    const repos = await getRepos("pariharnavneetcs90")

    return (
        <Section id="projects" className="bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Featured Projects</h2>
                    <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
                        Some of the open source projects I've worked on.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {repos.map((repo) => (
                        <Card key={repo.id} className="flex flex-col h-full hover:shadow-lg transition-shadow bg-card/50 backdrop-blur-sm">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <CardTitle className="truncate pr-2">{repo.name}</CardTitle>
                                    <div className="flex items-center text-muted-foreground text-sm">
                                        <Star className="mr-1 h-3 w-3 fill-current" />
                                        {repo.stargazers_count}
                                    </div>
                                </div>
                                <CardDescription className="line-clamp-2 h-10">
                                    {repo.description || "No description available"}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {repo.language && (
                                        <span className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20">
                                            {repo.language}
                                        </span>
                                    )}
                                    {/* Topics would go here but we'll keep it simple for now as they might overflow */}
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-between">
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={repo.html_url} target="_blank" rel="noopener noreferrer">
                                        <Github className="mr-2 h-4 w-4" />
                                        Code
                                    </Link>
                                </Button>
                                <Button size="sm" asChild>
                                    <Link href={repo.html_url} target="_blank" rel="noopener noreferrer">
                                        <ExternalLink className="mr-2 h-4 w-4" />
                                        Demo
                                    </Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </Section>
    )
}
