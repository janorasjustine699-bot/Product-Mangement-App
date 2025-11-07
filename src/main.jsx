import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css' // ✅ corrected import

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
