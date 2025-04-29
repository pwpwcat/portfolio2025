import { Link } from 'react-router-dom'
import { Blog } from '@/types/microcms'

type Props = { blogs: Blog[] }

export default function BlogList({ blogs }: Props) {
    return (
        <ul>
            {blogs.map((blog) => (
                <li key={blog.id}>
                    <Link to={`/blog/${blog.id}`}>
                        {blog.title}（
                        {new Date(blog.publishedAt).toLocaleDateString()})
                    </Link>
                </li>
            ))}
        </ul>
    )
}
