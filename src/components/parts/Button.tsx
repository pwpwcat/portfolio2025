import FadeLink from '../FadeLink'
import styles from './Button.module.sass'

type Props = {
    to: string
    children: React.ReactNode
}

const Button = ({ to, children }: Props) => {
    return (
        <div className={styles.ButtonWrapper}>
            <FadeLink to={to} className={styles.button}>
                {children}
            </FadeLink>
        </div>
    )
}

export default Button
