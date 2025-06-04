import { useEffect, useState, useRef } from 'react'
import styles from './Fukidashi.module.sass'
import FadeLink from '@/components/FadeLink'

type Props = {
    to: string
    label: string
    hideBelowY?: number
    onFinished?: () => void
}

const Fukidashi = ({ to, label, hideBelowY = 300, onFinished }: Props) => {
    const [visible, setVisible] = useState(true)
    const [displayText, setDisplayText] = useState('')
    const hasDisplayed = useRef(false)

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY < hideBelowY)
        }

        window.addEventListener('scroll', handleScroll)
        handleScroll()
        return () => window.removeEventListener('scroll', handleScroll)
    }, [hideBelowY])

    useEffect(() => {
        if (visible && !hasDisplayed.current) {
            setDisplayText('')
            const startDelay = 500
            const charDelay = 50

            const timeoutIds: NodeJS.Timeout[] = []

            const startTyping = () => {
                label.split('').forEach((char, i) => {
                    const t = setTimeout(() => {
                        setDisplayText((prev) => prev + char)
                        if (i === label.length - 1) {
                            hasDisplayed.current = true
                            onFinished?.()
                        }
                    }, charDelay * i)
                    timeoutIds.push(t)
                })
            }

            const startDelayId = setTimeout(startTyping, startDelay)
            timeoutIds.push(startDelayId)

            return () => {
                timeoutIds.forEach(clearTimeout)
            }
        }
        if (!visible && !hasDisplayed.current) {
            setDisplayText('')
        }
    }, [visible, label])

    return (
        <div
            className={`${styles.fukidashi} ${
                visible ? styles.visible : styles.hidden
            }`}
        >
            <FadeLink to={to}>
                {displayText.split('\n').map((line, i) => (
                    <span key={i}>
                        {line}
                        <br />
                    </span>
                ))}
            </FadeLink>
        </div>
    )
}

export default Fukidashi
