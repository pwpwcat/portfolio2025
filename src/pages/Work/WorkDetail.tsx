import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { client } from '@/lib/microcmsClient'
import { Work } from '@/types/microcms'
import styles from './WorkDetail.module.sass'
import Button from '@/components/parts/Button'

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
        <div className={styles.workDetail}>
            <div className={styles.workDetail__header}>
                <h2 className={styles.workDetail__title}>{work.title}</h2>
                <p className={styles.workDetail__date}>
                    制作年月｜
                    {work.date &&
                        new Date(work.date)
                            .toLocaleDateString('ja-JP', {
                                year: 'numeric',
                                month: '2-digit',
                            })
                            .replace(/\//g, '.')}
                </p>
                {work.link && (
                    <a
                        className={styles.workDetail__link}
                        href={work.link}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {work.link}
                    </a>
                )}
            </div>

            {work.thumb?.url && (
                <div className={styles.workDetail__thumb}>
                    <img src={work.thumb.url} alt={work.title} />
                </div>
            )}

            <div className={styles.workDetail__content}>
                <div dangerouslySetInnerHTML={{ __html: work.body || '' }} />
            </div>

            <Button to="/work" align="center">
                −&nbsp;Work List
            </Button>
        </div>
    )
}
