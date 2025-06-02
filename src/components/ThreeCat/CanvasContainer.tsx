// CanvasContainer.tsx
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import { OrbitControls } from '@react-three/drei'
import CatModel from './CatModel'

export default function CanvasContainer() {
    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: '#F7F5EF',
                zIndex: 0,
                pointerEvents: 'none',
            }}
        >
            <Canvas camera={{ position: [0, 1, 5], fov: 50 }}>
                <ambientLight intensity={3} />
                <directionalLight position={[2, 2, 5]} />

                {/* 🔽 SuspenseでCatModelを包む */}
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
