import { useEffect, useState } from 'react'
import { client } from '@/lib/microcmsClient'
import styles from './index.module.sass'
import { Blog, Work } from '@/types/microcms'

export default function Home() {
    const [blogs, setBlogs] = useState<Blog[]>([])
    const [works, setWorks] = useState<Work[]>([])
    // ブログと制作実績を取得
    useEffect(() => {
        async function loadBlogs() {
            try {
                const data = await client.getList<Blog>({
                    endpoint: 'blog',
                    queries: { limit: 3 },
                }) //最新3件のみ取得
                setBlogs(data.contents)
            } catch (error) {
                console.error(error)
            }
        }
        async function loadWorks() {
            try {
                const data = await client.getList<Work>({
                    endpoint: 'work',
                    queries: { limit: 2 },
                }) //最新2件のみ取得
                setWorks(data.contents)
            } catch (error) {
                console.error(error)
            }
        }

        loadBlogs()
        loadWorks()
    }, [])

    return (
        <div className={styles.home}>
            <h1>ようこそ！</h1>

            <section className={styles.blogSection}>
                <h2>制作実績</h2>
                <ul>
                    {works.map((work) => (
                        <li key={work.id}>
                            {work.title}（
                            {new Date(work.publishedAt).toLocaleDateString()})
                        </li>
                    ))}
                </ul>
            </section>

            <section className={styles.blogSection}>
                <h2>最新のブログ記事</h2>
                <ul>
                    {blogs.map((blog) => (
                        <li key={blog.id}>
                            {blog.title}（
                            {new Date(blog.publishedAt).toLocaleDateString()})
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
