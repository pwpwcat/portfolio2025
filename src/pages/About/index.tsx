import styles from './index.module.sass'

const About = () => {
    return (
        <>
            <div className={styles.about}>
                <h2 className={`corner-title ${styles['corner-title']}`}>
                    About me
                </h2>
                <div className={styles.about__contents}>
                    <p>Hi!</p>
                </div>
            </div>
        </>
    )
}

export default About
