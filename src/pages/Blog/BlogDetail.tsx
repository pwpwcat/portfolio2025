import { useParams } from 'react-router-dom'
import { useEffect, useState, useRef } from 'react'
import { client } from '@/lib/microcmsClient'
import { Blog } from '@/types/microcms'
import styles from './BlogDetail.module.sass'
import Button from '@/components/parts/Button'

// highlight.js
import hljs from 'highlight.js'
import 'highlight.js/styles/stackoverflow-light.css'

export default function BlogDetail() {
    const { id } = useParams<{ id: string }>()
    const [blog, setBlog] = useState<Blog | null>(null)
    const contentRef = useRef<HTMLDivElement>(null)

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

    // 描画後にコードブロックへハイライト適用
    useEffect(() => {
        if (!contentRef.current) return
        contentRef.current.querySelectorAll('pre code').forEach((block) => {
            hljs.highlightElement(block as HTMLElement)
        })
    }, [blog])

    if (!blog) return <p>Loading...</p>

    return (
        <div className={styles.blogDetail}>
            <div className={styles.blogDetail__header}>
                <h2 className={styles.blogDetail__title}>{blog.title}</h2>
                <p className={styles.blogDetail__date}>
                    {new Date(blog.publishedAt).toLocaleDateString()}
                </p>
            </div>
            <div
                className={styles.blogDetail__content}
                ref={contentRef}
                dangerouslySetInnerHTML={{ __html: blog.body || '' }}
            />
            <Button to="/blog" align="center">
                −&nbsp;Blog List
            </Button>
        </div>
    )
}
