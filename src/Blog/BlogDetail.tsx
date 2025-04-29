import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { client } from '@/lib/microcmsClient'
import { Blog } from '@/types/microcms'

export default function BlogDetail() {
    const { id } = useParams<{ id: string }>()
    const [blog, setBlog] = useState<Blog | null>(null)

    useEffect(() => {
        async function loadBlog() {
            if (!id) return
            try {
                const data = await client.getListDetail<Blog>({
                    endpoint: 'blog',
                    contentId: id,
                })
                setBlog(data)
            } catch (error) {
                console.error(error)
            }
        }

        loadBlog()
    }, [id])

    if (!blog) return <p>Loading...</p>

    return (
        <div>
            <h1>{blog.title}</h1>
            <p>{new Date(blog.publishedAt).toLocaleDateString()}</p>
            <div dangerouslySetInnerHTML={{ __html: blog.body || '' }} />
        </div>
    )
}
