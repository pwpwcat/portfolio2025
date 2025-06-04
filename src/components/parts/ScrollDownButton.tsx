import { useEffect, useState } from 'react'
import styles from './ScrollDownButton.module.sass'

type Props = {
    targetId: string
    className?: string
}

const ScrollDownButton = ({ targetId, className }: Props) => {
    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY < 10)
        }

        window.addEventListener('scroll', handleScroll)
        handleScroll() // 初回チェック

        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleClick = () => {
        const target = document.getElementById(targetId)
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <button
            onClick={handleClick}
            className={`${styles.scrollDown} ${
                isVisible ? styles.visible : styles.hidden
            } ${className || ''}`}
        ></button>
    )
}

export default ScrollDownButton
