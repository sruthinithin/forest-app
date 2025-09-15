import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppDesign from './AppDesign.jsx'
// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <AppDesign />
  </StrictMode>,
)
