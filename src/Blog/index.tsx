import { useEffect, useState } from 'react'
import { fetchMicroCMS } from '../lib/microcmsClient'

type Blog = { id: string; title: string; publishedAt: string }

export default function loadBlogs() {
    const [blogs, setBlogs] = useState<Blog[]>([])
    useEffect(() => {
        const loadBlogs = async () => {
            try {
                const data = await fetchMicroCMS('blog')
                setBlogs(data.contents)
            } catch (error) {
                console.error('Error fetching blogs:', error)
            }
        }
        loadBlogs()
    }, [])

    return (
        <div>
            <h1>Blog</h1>
            <ul>
                {blogs.map((blog) => (
                    <li key={blog.id}>
                        <h2>{blog.title}</h2>
                        <p>{new Date(blog.publishedAt).toLocaleDateString()}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}
