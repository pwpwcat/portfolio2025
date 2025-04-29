import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import '../index.css'
import styles from './global.module.sass'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <div className={styles.container}>
            <App />
        </div>
    </StrictMode>
)
