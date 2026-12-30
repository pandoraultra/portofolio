import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import '@fontsource-variable/bricolage-grotesque/opsz.css'
import '@fontsource-variable/instrument-sans'
import './index.css'
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: true }}><App/></BrowserRouter></MotionConfig>)
