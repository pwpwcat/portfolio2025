import { useState } from 'react'
import styles from './Header.module.sass'
import GlobalNav from './GlobalNav'
import { Link } from 'react-router-dom'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <header className={styles.header}>
            <Link to="/" className={styles.logo}>
                <h1 className={isOpen ? styles.logoOpen : styles.logo}>
                    pwpwcat
                </h1>
            </Link>
            <GlobalNav isOpen={isOpen} toggle={() => setIsOpen(!isOpen)} />
        </header>
    )
}

export default Header
