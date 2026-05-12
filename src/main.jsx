import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Card from './components/Card.jsx'
import App from './App.jsx'
import Test from './Test.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Card />
  </StrictMode>,
)
