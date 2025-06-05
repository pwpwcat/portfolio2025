import { useEffect } from 'react'
import { BrowserRouter as Router, useLocation } from 'react-router-dom'
import Layout from '@/components/Layout'
import AppRoutes from './AppRoutes'
import '@/styles/global.sass'
import ScrollToTop from '@/components/utility/ScrollToTop'

const BodyClassHandler = () => {
    const location = useLocation()

    useEffect(() => {
        // ページ名の抽出
        const path = location.pathname.split('/')[1] || 'home'

        // クラスのリセット
        document.body.classList.remove('home', 'about', 'blog', 'work')

        // 該当ページ名を追加
        document.body.classList.add(path)

        return () => {
            document.body.classList.remove(path)
        }
    }, [location.pathname])

    return null
}

const ScrollHandler = () => {
    const location = useLocation()

    useEffect(() => {
        const content = document.querySelector('.content-wrap')
        if (!content) return

        // ここで遅延付きで fadein を追加
        const delayTimer = setTimeout(() => {
            content.classList.remove('fadeout')
            content.classList.add('fadein')

            // fadeinを一定時間後に削除
            const clearTimer = setTimeout(() => {
                content.classList.remove('fadein')
            }, 1000)

            // クリーンアップで二重 clear
            return () => clearTimeout(clearTimer)
        }, 500) // ← この delay を調整できます（300ms など）

        return () => clearTimeout(delayTimer)
    }, [location.pathname])

    return null
}

const App = () => {
    return (
        <Router>
            <ScrollToTop />
            <BodyClassHandler />
            <ScrollHandler />
            <Layout>
                <AppRoutes />
            </Layout>
        </Router>
    )
}

export default App
