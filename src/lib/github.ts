export interface Repo {
    id: number
    name: string
    description: string
    html_url: string
    stargazers_count: number
    language: string
    updated_at: string
    topics: string[]
}

export async function getRepos(username: string = "vercel"): Promise<Repo[]> {
    try {
        const res = await fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
            { next: { revalidate: 3600 } }
        )

        if (!res.ok) {
            throw new Error("Failed to fetch repos")
        }

        const repos = await res.json()
        return repos
    } catch (error) {
        console.error("Error fetching repos:", error)
        return []
    }
}
