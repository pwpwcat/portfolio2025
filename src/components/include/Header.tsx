import { useState } from 'react'
import styles from './Header.module.sass'
import GlobalNav from './GlobalNav'
import FadeLink from '@/components/FadeLink'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <header className={styles.header}>
            <FadeLink to="/" className={styles.logo}>
                <h1 className={isOpen ? styles.logoOpen : styles.logo}>
                    pwpwcat
                </h1>
            </FadeLink>
            <GlobalNav isOpen={isOpen} toggle={() => setIsOpen(!isOpen)} />
        </header>
    )
}

export default Header
