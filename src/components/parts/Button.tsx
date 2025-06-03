import { Link } from 'react-router-dom'
import styles from './Button.module.sass'

type Props = {
    to: string
    children: React.ReactNode
}

const Button = ({ to, children }: Props) => {
    return (
        <div className={styles.ButtonWrapper}>
            <Link to={to} className={styles.button}>
                {children}
            </Link>
        </div>
    )
}

export default Button
