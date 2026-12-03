import { MotionEnhancer } from './components/MotionEnhancer'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <MotionEnhancer />
  </StrictMode>,
)

