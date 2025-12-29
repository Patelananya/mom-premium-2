import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Initialize sample data
import { initializeSampleData } from './utils/storage'

// Initialize sample medicines if localStorage is empty
initializeSampleData()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

