import { useState } from 'react'
import styles from './index.module.sass'
import Fukidashi from '@/components/parts/Fukidashi'
import Button from '@/components/parts/Button'
import ScrollDownButton from '@/components/parts/ScrollDownButton'
import { FaSquareXTwitter } from 'react-icons/fa6'

const About = () => {
    const [showScrollButton, setShowScrollButton] = useState(false)
    return (
        <>
            <div className={styles.about}>
                <Fukidashi
                    to="#profile"
                    label={'Hello!!\nI’m web developer'}
                    onFinished={() => setShowScrollButton(true)}
                />
                {showScrollButton && <ScrollDownButton targetId="home" />}
                <div className={styles.about__contents} id="profile">
                    <h2 className={`corner-title ${styles['corner-title']}`}>
                        About me
                    </h2>
                    <p>Karen Yoshiwa 1996.03.08</p>
                    <p>Web Coder & Front End Developer 🔰</p>
                    <a
                        href="https://x.com/20siesta"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaSquareXTwitter size={30} color="#2e2e43" />
                    </a>
                    <Button to="/work" align="center">
                        Work List&nbsp; −
                    </Button>
                </div>
            </div>
        </>
    )
}

export default About
