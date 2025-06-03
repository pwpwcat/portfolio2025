import { useEffect, useState } from 'react'
import { client } from '@/lib/microcmsClient'
import { Blog, Work } from '@/types/microcms'
import { Link } from 'react-router-dom'
import styles from './index.module.sass'
import WorkList from '@/components/WorkList'
import BlogList from '@/components/BlogList'
import CanvasContainer from '@/components/ThreeCat/CanvasContainer'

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
        <>
            <CanvasContainer />
            <div className={styles.home}>
                <section className={styles.home__section}>
                    <h2 className="corner-title">Work</h2>
                    <WorkList works={works} />
                    <div className={styles.sectionLink}>
                        <Link to="/work">Vire more</Link>
                    </div>
                </section>
                <section className={styles.home__section}>
                    <h2 className="corner-title">Blog</h2>
                    <BlogList blogs={blogs} />
                    <div className={styles.sectionLink}>
                        <Link to="/blog">View more</Link>
                    </div>
                </section>
            </div>
        </>
    )
}
