import FadeLink from '@/components/FadeLink'
import styles from './GlobalNav.module.sass'

type Props = {
    isOpen: boolean
    toggle: () => void
}

const GlobalNav = ({ isOpen, toggle }: Props) => {
    return (
        <div className={styles.navWrapper}>
            <button
                className={`${styles.hamburger} ${isOpen ? styles.open : ''}`}
                onClick={toggle}
            >
                <span />
                <span />
            </button>

            <nav className={`${styles.nav} ${isOpen ? styles.open : ''}`}>
                <ul>
                    <li onClick={toggle}>
                        <FadeLink to="/" className="home-link">
                            Home
                        </FadeLink>
                    </li>
                    <li onClick={toggle}>
                        <FadeLink to="/about">About</FadeLink>
                    </li>
                    <li onClick={toggle}>
                        <FadeLink to="/blog">Blog</FadeLink>
                    </li>
                    <li onClick={toggle}>
                        <FadeLink to="/work">Work</FadeLink>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default GlobalNav
