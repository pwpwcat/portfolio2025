import FadeLink from '../components/FadeLink'
import { Blog } from '@/types/microcms'
import styles from './BlogList.module.sass'

type Props = { blogs: Blog[] }

export default function BlogList({ blogs }: Props) {
    const isNew = (publishedAt: string) => {
        const now = new Date()
        const publishedDate = new Date(publishedAt)
        const diffTime = now.getTime() - publishedDate.getTime()
        const diffDays = diffTime / (1000 * 60 * 60 * 24)
        return diffDays <= 7
    }

    const sortedBlogs = [...blogs].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )

    return (
        <ul className={styles.blogList}>
            {sortedBlogs.map((blog) => (
                <li key={blog.id} className={styles.blogItem}>
                    <FadeLink
                        to={`/blog/${blog.id}`}
                        className={styles.blogLink}
                    >
                        <span className={styles.blogDate}>
                            {new Date(blog.publishedAt)
                                .toLocaleDateString('ja-JP', {
                                    year: 'numeric',
                                    month: '2-digit',
                                    day: '2-digit',
                                })
                                .replace(/\//g, '.')}
                        </span>
                        <span className={styles.blogTitle}>
                            {blog.title}
                            {isNew(blog.publishedAt) && (
                                <span className={styles.newDot} />
                            )}
                        </span>
                    </FadeLink>
                </li>
            ))}
        </ul>
    )
}
