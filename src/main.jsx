import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { WeatherApps } from './WeatherApps.jsx'
import './style/weatherStyle.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WeatherApps />
  </StrictMode>,
)
