import styles from './Footer.module.sass'

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <p>
                &copy; {new Date().getFullYear()} pwpwcat. All rights reserved.
            </p>
        </footer>
    )
}

export default Footer
