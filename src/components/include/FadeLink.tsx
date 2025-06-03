import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

type Props = {
    to: string
    children: React.ReactNode
    className?: string
}

const FadeLink = ({ to, children, className }: Props) => {
    const navigate = useNavigate()
    const [isFading, setIsFading] = useState(false)

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault()
        setIsFading(true)

        document.body.classList.add('page-fade-out') // フェードアウト用クラス

        setTimeout(() => {
            navigate(to)
            document.body.classList.remove('page-fade-out')
        }, 600) // フェードアウトが終わるまで待つ
    }

    return (
        <a href={to} onClick={handleClick} className={className}>
            {children}
        </a>
    )
}

export default FadeLink
