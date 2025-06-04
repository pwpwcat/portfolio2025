import { useEffect, useState } from 'react'
import { client } from '@/lib/microcmsClient'
import styles from './index.module.sass'
import WorkList from '@/components/WorkList'

type Work = { id: string; title: string; publishedAt: string }

export default function loadWorks() {
    const [works, setWorks] = useState<Work[]>([])
    useEffect(() => {
        async function loadWorks() {
            try {
                const data = await client.getList<Work>({ endpoint: 'work' })
                setWorks(data.contents)
            } catch (error) {
                console.error(error)
            }
        }
        loadWorks()
    }, [])

    return (
        <div className={styles.work}>
            <h2 className={`corner-title ${styles['corner-title']}`}>Work</h2>
            <WorkList works={works} />
        </div>
    )
}
