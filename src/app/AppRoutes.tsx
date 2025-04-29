import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'

const Home = lazy(() => import('@/Home'))
const About = lazy(() => import('@/About'))
const Blog = lazy(() => import('@/Blog'))
const Work = lazy(() => import('@/Work'))

import BlogDetail from '@/Blog/BlogDetail'
import WorkDetail from '@/Work/WorkDetail'

const AppRoutes = () => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogDetail />} />{' '}
                <Route path="/work" element={<Work />} />
                <Route path="/work/:id" element={<WorkDetail />} />{' '}
            </Routes>
        </Suspense>
    )
}

export default AppRoutes
