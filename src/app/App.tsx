// app/App.tsx
import { useEffect } from 'react'
import { BrowserRouter as Router, useLocation } from 'react-router-dom'
import Layout from '@/components/Layout'
import AppRoutes from './AppRoutes'
import '@/styles/global.sass'

const ScrollHandler = () => {
    const location = useLocation()

    useEffect(() => {
        // 遷移直後に fadeout を外し、fadein を付与
        document.body.classList.remove('fadeout')
        document.body.classList.add('fadein')

        const timer = setTimeout(() => {
            document.body.classList.remove('fadein')
        }, 1000)

        return () => clearTimeout(timer)
    }, [location.pathname])

    return null
}

const App = () => {
    return (
        <Router>
            <ScrollHandler />
            <Layout>
                <AppRoutes />
            </Layout>
        </Router>
    )
}

export default App
