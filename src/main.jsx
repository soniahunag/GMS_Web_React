import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'  /* Front-end router for listining website and rendering pages*/ 
import './index.css'
import App from './App.jsx'
import './styles/layout.css'

createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
  </StrictMode>
)
