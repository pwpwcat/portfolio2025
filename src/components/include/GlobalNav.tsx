import { Link } from 'react-router-dom'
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
                        <Link to="/" onClick={toggle}>
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link to="/about" onClick={toggle}>
                            About
                        </Link>
                    </li>
                    <li>
                        <Link to="/blog" onClick={toggle}>
                            Blog
                        </Link>
                    </li>
                    <li>
                        <Link to="/work" onClick={toggle}>
                            Work
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    )
}

export default GlobalNav
