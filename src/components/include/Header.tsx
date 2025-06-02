import { useState } from 'react'
import styles from './Header.module.sass'
import GlobalNav from './GlobalNav'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <header className={styles.header}>
            <h1 className={isOpen ? styles.logoOpen : styles.logo}>pwpwcat</h1>
            <GlobalNav isOpen={isOpen} toggle={() => setIsOpen(!isOpen)} />
        </header>
    )
}

export default Header
