import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { PreferencesProvider } from '@/lib/preferences'
import App from './App'
import './index.css'

// HashRouter: URL seperti /#/projects bekerja di GitHub Pages tanpa konfigurasi server.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PreferencesProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </PreferencesProvider>
  </StrictMode>,
)
