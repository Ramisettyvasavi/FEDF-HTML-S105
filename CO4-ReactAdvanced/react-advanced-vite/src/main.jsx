import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
//o
// import App from './App.jsx'
import ErrorBoundariesDemo from './ErrorBoundariesDemo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundariesDemo />
  </StrictMode>,
)
