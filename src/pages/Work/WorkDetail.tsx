import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { client } from '@/lib/microcmsClient'
import { Work } from '@/types/microcms'

export default function WorkDetail() {
    const { id } = useParams<{ id: string }>()
    const [work, setWork] = useState<Work | null>(null)

    useEffect(() => {
        async function loadWork() {
            if (!id) return
            try {
                const data = await client.getListDetail<Work>({
                    endpoint: 'work',
                    contentId: id,
                })
                setWork(data)
            } catch (error) {
                console.error(error)
            }
        }
        loadWork()
    }, [id])

    if (!work) return <p>Loading...</p>

    return (
        <div>
            <div>
                <h1>
                    {work.title}
                    <span>
                        制作年月：
                        {work.date &&
                            new Date(work.date).toLocaleDateString('ja-JP', {
                                year: 'numeric',
                                month: '2-digit',
                            })}
                        {work.link && (
                            <a
                                href={work.link}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {work.link}
                            </a>
                        )}
                    </span>
                </h1>
            </div>

            {work.thumb?.url && (
                <div>
                    <img src={work.thumb.url} alt={work.title} />
                </div>
            )}

            <div>
                <div dangerouslySetInnerHTML={{ __html: work.body || '' }} />
            </div>

            <Link to="/work">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                    />
                </svg>
                実績一覧へ
            </Link>
        </div>
    )
}
