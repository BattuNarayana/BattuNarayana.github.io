import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

console.log(
  '%c👋 poking around the console — hi, fellow engineer.\n%cIf you found something worth talking about, my inbox is in the Contact section.',
  'font-family: monospace; font-size: 13px; color: #7986ff; font-weight: bold;',
  'font-family: monospace; font-size: 12px; color: #8a93a6;'
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
