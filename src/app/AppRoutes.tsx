import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'

const Home = lazy(() => import('@/Home'))
const About = lazy(() => import('@/About'))
const Blog = lazy(() => import('@/Blog'))
const Work = lazy(() => import('@/Work'))

const AppRoutes = () => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/work" element={<Work />} />
            </Routes>
        </Suspense>
    )
}

export default AppRoutes
