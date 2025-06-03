import { useEffect, useState } from 'react'
import Header from './include/Header'
import Footer from './include/Footer'
import CanvasContainer from './ThreeCat/CanvasContainer'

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
            <CanvasContainer />
            <Header />
            <div className={`content-wrap ${loaded ? 'loaded' : ''}`}>
                {children}
                <Footer />
            </div>
        </>
    )
}

export default Layout
