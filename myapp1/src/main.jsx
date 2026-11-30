import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import emp from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <emp />
  </StrictMode>,
)
