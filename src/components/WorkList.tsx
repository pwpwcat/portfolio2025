import FadeLink from '../components/FadeLink'
import { Work } from '@/types/microcms'
import styles from './WorkList.module.sass'

type Props = { works: Work[] }

export default function WorkList({ works }: Props) {
    return (
        <ul className={styles.workList}>
            {works.map((work) => (
                <li key={work.id} className={styles.workItem}>
                    <FadeLink
                        to={`/work/${work.id}`}
                        className={styles.workLink}
                    >
                        {work.thumb && (
                            <div className={styles.workThumb}>
                                <img src={work.thumb.url} alt={work.title} />
                            </div>
                        )}
                        <div className={styles.workMeta}>
                            <span className={styles.workTitle}>
                                {work.title}
                            </span>
                            <span className={styles.workDate}>
                                ｜
                                {work.publishedAt &&
                                    new Date(work.publishedAt)
                                        .toLocaleDateString('ja-JP', {
                                            year: 'numeric',
                                            month: '2-digit',
                                            day: '2-digit',
                                        })
                                        .replace(/\//g, '.')}
                            </span>
                        </div>
                    </FadeLink>
                </li>
            ))}
        </ul>
    )
}
