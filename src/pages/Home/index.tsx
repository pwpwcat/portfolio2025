import { useEffect, useState } from 'react'
import { client } from '@/lib/microcmsClient'
import { Blog, Work } from '@/types/microcms'
import styles from './index.module.sass'
import WorkList from '@/components/WorkList'
import BlogList from '@/components/BlogList'
import Button from '@/components/parts/Button'
import Fukidashi from '@/components/parts/Fukidashi'
import ScrollDownButton from '@/components/parts/ScrollDownButton'

export default function Home() {
    const [blogs, setBlogs] = useState<Blog[]>([])
    const [works, setWorks] = useState<Work[]>([])
    const [showScrollButton, setShowScrollButton] = useState(false)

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
            <Fukidashi
                to="/about"
                label="About Me!&nbsp;&nbsp;−"
                onFinished={() => setShowScrollButton(true)}
            />
            {showScrollButton && <ScrollDownButton targetId="home" />}
            <div className={styles.home} id="home">
                <section className={styles.home__section}>
                    <h2 className="corner-title">Work</h2>
                    <WorkList works={works} />
                    <Button to="/work">View more&nbsp; −</Button>
                </section>
                <section className={styles.home__section}>
                    <h2 className="corner-title">Blog</h2>
                    <BlogList blogs={blogs} />
                    <Button to="/blog">View more&nbsp; −</Button>
                </section>
            </div>
        </>
    )
}
