import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { applySettings, loadSettings } from './lib/settings.js'
import './index.css'

// Before anything draws, so a saved theme or text size never flashes.
applySettings(loadSettings())
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
