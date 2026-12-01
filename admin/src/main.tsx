import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App'
import { applySavedTheme } from './theme'

const githubPagesRoute = new URLSearchParams(window.location.search).get('__gh_route')
if (githubPagesRoute) {
  window.history.replaceState(null, '', `/Login/admin${githubPagesRoute}`)
}

applySavedTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.PROD ? '/Login/admin' : undefined}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
