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
                    <li>
                        <FadeLink to="/" onClick={toggle}>
                            Home
                        </FadeLink>
                    </li>
                    <li>
                        <FadeLink to="/about" onClick={toggle}>
                            About
                        </FadeLink>
                    </li>
                    <li>
                        <FadeLink to="/blog" onClick={toggle}>
                            Blog
                        </FadeLink>
                    </li>
                    <li>
                        <FadeLink to="/work" onClick={toggle}>
                            Work
                        </FadeLink>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default GlobalNav
