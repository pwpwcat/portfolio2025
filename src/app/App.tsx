import { BrowserRouter as Router } from 'react-router-dom'
import Layout from '@/components/Layout'
import AppRoutes from './AppRoutes'
import '@/styles/global.sass'

const App = () => {
    return (
        <Router>
            <Layout>
                <AppRoutes />
            </Layout>
        </Router>
    )
}

export default App
