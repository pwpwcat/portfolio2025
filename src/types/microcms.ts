export type Blog = {
    id: string
    title: string
    publishedAt: string
    body?: string
}

export type Work = {
    id: string
    title: string
    description?: string
    thumb?: {
        url: string
        height?: number
        width?: number
    }
    publishedAt?: string
    date?: string
    link?: string
    body?: string
}
