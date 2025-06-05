import FadeLink from '../FadeLink'
import styles from './Button.module.sass'

type Props = {
    to: string
    children: React.ReactNode
    align?: 'left' | 'center' | 'right' // 配置を指定
}

const Button = ({ to, children, align = 'right' }: Props) => {
    return (
        <div className={`${styles.ButtonWrapper} ${styles[align]}`}>
            <FadeLink to={to} className={styles.button}>
                <span>{children}</span>
            </FadeLink>
        </div>
    )
}

export default Button
