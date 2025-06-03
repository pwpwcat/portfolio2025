import { useNavigate } from 'react-router-dom'

type Props = {
    to: string
    children: React.ReactNode
    className?: string
}

const FadeLink = ({ to, children, className }: Props) => {
    const navigate = useNavigate()

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault()

        // fadein を削除し fadeout を追加
        document.body.classList.remove('fadein')
        document.body.classList.add('fadeout')

        // 遷移は 600ms 後
        setTimeout(() => {
            navigate(to)
        }, 600)
    }

    return (
        <a href={to} onClick={handleClick} className={className}>
            {children}
        </a>
    )
}

export default FadeLink
