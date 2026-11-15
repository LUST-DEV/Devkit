import { Component } from 'react'
import type { ReactNode } from 'react'
import { useI18n } from '../i18n/I18nProvider'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  failed: boolean
}

function ErrorFallback({ onRetry }: { onRetry: () => void }) {
  const { t } = useI18n()
  return (
    <div role="alert" className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 bg-app px-6 text-center text-fg">
      <h1 className="text-2xl font-bold">{t('error.title')}</h1>
      <p className="text-sm text-muted">{t('error.body')}</p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent2"
        >
          {t('error.retry')}
        </button>
        <a
          href="/"
          className="rounded-md border border-edge px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent2"
        >
          {t('common.backToDashboard')}
        </a>
      </div>
    </div>
  )
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) {
      return this.props.children
    }
    return <ErrorFallback onRetry={() => this.setState({ failed: false })} />
  }
}
