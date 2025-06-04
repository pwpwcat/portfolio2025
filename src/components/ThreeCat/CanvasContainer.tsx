import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef, useState, useEffect } from 'react'
import { OrbitControls } from '@react-three/drei'
import { useLocation } from 'react-router-dom'
import CatModel from './CatModel'
import { Group } from 'three'

export default function CanvasContainer() {
    const [blurOn, setBlurOn] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const isTopOrAbout =
            location.pathname === '/' || location.pathname === '/about'

        if (isTopOrAbout) {
            const onScroll = () => {
                setBlurOn(window.scrollY > 400)
            }
            window.addEventListener('scroll', onScroll)
            onScroll() // 初回チェック
            return () => window.removeEventListener('scroll', onScroll)
        } else {
            // TOP/ABOUT 以外は常にぼかす
            setBlurOn(true)
            return () => {}
        }
    }, [location.pathname])

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: 0,
                pointerEvents: 'none',
            }}
        >
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backdropFilter: blurOn ? 'blur(6px)' : 'blur(0px)',
                    transition: 'backdrop-filter 0.5s ease',
                    zIndex: 1,
                    pointerEvents: 'none',
                }}
            />

            <Canvas camera={{ position: [0, 1, 5], fov: 50 }}>
                <ambientLight intensity={3} />
                <directionalLight position={[2, 2, 5]} />
                <Suspense fallback={null}>
                    <AnimatedCat />
                </Suspense>
                <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
        </div>
    )
}

function AnimatedCat() {
    const ref = useRef<Group>(null)
    const lastScrollY = useRef(0)
    const velocity = useRef(0)

    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768
    const scale = isMobile ? 0.04 : 0.05

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime()

        const currentScroll = window.scrollY
        const deltaScroll = currentScroll - lastScrollY.current
        lastScrollY.current = currentScroll

        velocity.current *= 0.93
        velocity.current += deltaScroll * 0.0007

        const spinSpeed = 0.5 + velocity.current

        if (ref.current) {
            ref.current.rotation.y = t * spinSpeed
        }
    })

    return <CatModel ref={ref} scale={scale} />
}
