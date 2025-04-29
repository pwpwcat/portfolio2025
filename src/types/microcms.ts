export type Blog = { id: string; title: string; publishedAt: string }

export type Work = {
    id: string
    title: string
    description: string
    thumbnail?: { url: string }
}
