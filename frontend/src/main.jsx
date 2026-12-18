import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import App from './App.jsx'
import '@fontsource-variable/archivo/wdth.css'
import './index.css'

// Static previews (VITE_PREVIEW=1) have no server rewrites, so they route on the hash.
const Router = import.meta.env.VITE_PREVIEW ? HashRouter : BrowserRouter

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>,
)
