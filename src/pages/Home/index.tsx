import { useEffect, useState } from 'react'
import { client } from '@/lib/microcmsClient'
import { Blog, Work } from '@/types/microcms'
import { Link } from 'react-router-dom'
import styles from './index.module.sass'
import WorkList from '@/components/WorkList'
import BlogList from '@/components/BlogList'
import CanvasContainer from '@/components/ThreeCat/CanvasContainer'
import Button from '@/components/parts/Button'
import FadeLink from '@/components/FadeLink'

export default function Home() {
    const [blogs, setBlogs] = useState<Blog[]>([])
    const [works, setWorks] = useState<Work[]>([])
    const [showAbout, setShowAbout] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)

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

    // スクロール時の処理
    useEffect(() => {
        const handleScroll = () => {
            const currentY = window.scrollY

            if (currentY > 300) {
                setShowAbout(false) // 100pxより下 → 非表示
            } else {
                setShowAbout(true) // 100px以下 → 表示
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <>
            <CanvasContainer />
            <div
                className={`${styles.aboutMe} ${
                    showAbout ? styles.visible : styles.hidden
                }`}
            >
                <FadeLink to="/about" className="button">
                    About Me
                </FadeLink>
            </div>
            <div className={styles.home}>
                <section className={styles.home__section}>
                    <h2 className="corner-title">Work</h2>
                    <WorkList works={works} />
                    <Button to="/work">View more</Button>
                </section>
                <section className={styles.home__section}>
                    <h2 className="corner-title">Blog</h2>
                    <BlogList blogs={blogs} />
                    <Button to="/blog">View more</Button>
                </section>
            </div>
        </>
    )
}
