import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef, useState, useEffect } from 'react'
import { OrbitControls } from '@react-three/drei'
import CatModel from './CatModel'

export default function CanvasContainer() {
    const [blurOn, setBlurOn] = useState(false)
    useEffect(() => {
        const onScroll = () => {
            setBlurOn(window.scrollY > 400)
        }
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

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
    const ref = useRef<any>()
    const lastScrollY = useRef(0)
    const velocity = useRef(0)

    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768
    const scale = isMobile ? 0.04 : 0.06

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime()

        // スクロール速度の検出
        const currentScroll = window.scrollY
        const deltaScroll = currentScroll - lastScrollY.current
        lastScrollY.current = currentScroll

        // スクロール速度を記録（減衰させて滑らかに）
        velocity.current *= 0.93 // 減衰をやや緩め
        velocity.current += deltaScroll * 0.0007 // 加速（調整可）

        const spinSpeed = 0.5 + velocity.current // 基本回転 + スクロール速度

        if (ref.current) {
            ref.current.rotation.y = t * spinSpeed
        }
    })

    return <CatModel ref={ref} scale={scale} />
}
