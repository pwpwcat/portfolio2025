import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'

const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const Blog = lazy(() => import('@/pages/Blog'))
const Work = lazy(() => import('@/pages/Work'))

import BlogDetail from '@/pages/Blog/BlogDetail'
import WorkDetail from '@/pages/Work/WorkDetail'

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
