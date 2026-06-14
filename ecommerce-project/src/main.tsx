import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import axios from 'axios'

(window as any).axios = axios;

createRoot(document.getElementById('root')!).render(
<StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
    </StrictMode>,
)
