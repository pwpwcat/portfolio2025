import { useEffect, useState } from 'react'
import Header from './include/Header'
import Footer from './include/Footer'
import styles from './Layout.module.sass'

const Layout = ({ children }: { children: React.ReactNode }) => {
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoaded(true)
        }, 800)
        return () => clearTimeout(timer)
    }, [])

    return (
        <>
            <Header />
            <div
                className={`${styles.contentWrap} ${loaded ? styles.loaded : ''}`}
            >
                {children}
                <Footer />
            </div>
        </>
    )
}

export default Layout
