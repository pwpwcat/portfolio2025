import { useNavigate } from 'react-router-dom'

type Props = {
    to: string
    children: React.ReactNode
    className?: string
    onClick?: () => void
}

const FadeLink = ({ to, children, className, onClick }: Props) => {
    const navigate = useNavigate()

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault()
        onClick?.()
        const content = document.querySelector('.content-wrap')
        content?.classList.remove('fadein')
        content?.classList.add('fadeout')

        setTimeout(() => {
            navigate(to)
        }, 500)
    }

    return (
        <a href={to} onClick={handleClick} className={className}>
            {children}
        </a>
    )
}

export default FadeLink
