import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import { applySavedTheme } from './theme'

const githubPagesRoute = new URLSearchParams(window.location.search).get('__gh_route')
if (githubPagesRoute) {
  window.history.replaceState(null, '', `/Login${githubPagesRoute}`)
}

applySavedTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename="/Login">
      <App />
    </BrowserRouter>
  </StrictMode>,
)
