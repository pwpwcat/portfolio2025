import { useEffect, useState } from 'react'
import { client } from '@/lib/microcmsClient'
import BlogList from '@/components/BlogList'

type Blog = { id: string; title: string; publishedAt: string }

export default function loadBlogs() {
    const [blogs, setBlogs] = useState<Blog[]>([])
    useEffect(() => {
        async function loadBlogs() {
            try {
                const data = await client.getList<Blog>({ endpoint: 'blog' })
                setBlogs(data.contents)
            } catch (error) {
                console.error(error)
            }
        }
        loadBlogs()
    }, [])

    return (
        <div>
            <h1>Blog</h1>
            <BlogList blogs={blogs} />
        </div>
    )
}
