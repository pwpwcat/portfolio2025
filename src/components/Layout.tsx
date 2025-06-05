import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './include/Header'
import Footer from './include/Footer'
import CanvasContainer from './ThreeCat/CanvasContainer'
import Fukidashi from './parts/Fukidashi'

const Layout = ({ children }: { children: React.ReactNode }) => {
    const [canvasVisible, setCanvasVisible] = useState(false)
    const [contentVisible, setContentVisible] = useState(false)
    const [isLoaded, setIsLoaded] = useState(false)

    useEffect(() => {
        setCanvasVisible(true)

        const contentTimer = setTimeout(() => {
            setContentVisible(true)

            const loadedTimer = setTimeout(() => {
                setIsLoaded(true)
            }, 1000)

            return () => clearTimeout(loadedTimer)
        }, 3000)

        return () => clearTimeout(contentTimer)
    }, [])

    return (
        <>
            <AnimatePresence>
                {canvasVisible && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        style={{ position: 'relative', zIndex: 0 }}
                    >
                        <CanvasContainer />
                        <AnimatePresence>
                            {!contentVisible && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                    }}
                                >
                                    <Fukidashi
                                        to="#"
                                        label="Loading..."
                                        hideBelowY={9999}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {contentVisible && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        style={{ position: 'relative', zIndex: 1 }}
                    >
                        <Header />
                        <div
                            className={`content-wrap ${isLoaded ? 'loaded' : ''}`}
                        >
                            {children}
                            <Footer />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Layout
