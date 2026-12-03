import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/base.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

/*
  HMR self-check: if this line does not appear in the browser console, the
  page is not being served by the dev server (a preview build, a stale tab on
  another port, or a cached file). Edits will only show up after a manual
  reload in that case.
*/
if (import.meta.hot) {
  console.info('[BrainHive] HMR connected — edits update in place.')
}
