import { Link } from 'react-router-dom'
import { Work } from '@/types/microcms'

type Props = { works: Work[] }

export default function WorkList({ works }: Props) {
    return (
        <ul>
            {works.map((work) => (
                <li key={work.id}>
                    <Link to={`/work/${work.id}`}>
                        {work.thumb && (
                            <img src={work.thumb.url} alt={work.title} />
                        )}
                        <div>
                            {work.title}（
                            {new Date(work.publishedAt).toLocaleDateString()})
                        </div>
                    </Link>
                </li>
            ))}
        </ul>
    )
}
