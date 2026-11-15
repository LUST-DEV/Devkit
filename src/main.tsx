import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './app/App'
import { OnboardingProvider } from './features/onboarding/OnboardingProvider'
import { ToolHistoryProvider } from './features/toolHistory/ToolHistoryProvider'
import { I18nProvider } from './i18n/I18nProvider'
import './styles/index.css'

const root = document.getElementById('root')
if (!root) {
  throw new Error('Root element #root not found')
}

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <I18nProvider>
        <ToolHistoryProvider>
          <OnboardingProvider>
            <App />
          </OnboardingProvider>
        </ToolHistoryProvider>
      </I18nProvider>
    </BrowserRouter>
  </StrictMode>,
)
