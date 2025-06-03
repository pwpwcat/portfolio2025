import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import styles from './Header.module.sass'
import GlobalNav from './GlobalNav'
import FadeLink from '@/components/FadeLink'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    const location = useLocation()
    const isTop = location.pathname === '/'

    return (
        <header className={styles.header}>
            {isTop ? (
                <h1 className={isOpen ? styles.logoOpen : styles.logo}>
                    pwpwcat
                </h1>
            ) : (
                <FadeLink to="/" className={styles.logo}>
                    <h1 className={isOpen ? styles.logoOpen : styles.logo}>
                        pwpwcat
                    </h1>
                </FadeLink>
            )}
            <GlobalNav isOpen={isOpen} toggle={() => setIsOpen(!isOpen)} />
        </header>
    )
}

export default Header
