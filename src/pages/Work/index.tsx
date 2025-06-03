import { useEffect, useState } from 'react'
import { client } from '@/lib/microcmsClient'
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
        <div>
            <h1>Work</h1>
            <WorkList works={works} />
        </div>
    )
}
