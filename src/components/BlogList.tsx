import FadeLink from '../components/FadeLink'
import { Blog } from '@/types/microcms'
import styles from './BlogList.module.sass'

type Props = { blogs: Blog[] }

export default function BlogList({ blogs }: Props) {
    return (
        <ul className={styles.blogList}>
            {blogs.map((blog) => (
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
                        <span className={styles.blogTitle}>{blog.title}</span>
                    </FadeLink>
                </li>
            ))}
        </ul>
    )
}
