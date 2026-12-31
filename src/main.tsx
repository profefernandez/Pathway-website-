import { createRoot } from 'react-dom/client'
import App from './app/App'
import './styles/tokens.css'
import './styles/globals.css'
import './styles/campus.css'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
import { StrictMode } from 'react'
