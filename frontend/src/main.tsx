import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './connection'
import App from './App' // Removed .js extensions to let TypeScript resolve

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
