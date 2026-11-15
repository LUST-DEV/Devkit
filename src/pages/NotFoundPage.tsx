import { Link } from 'react-router'
import { useI18n } from '../i18n/I18nProvider'

export function NotFoundPage() {
  const { t } = useI18n()
  return (
    <div className="mx-auto max-w-md space-y-4 text-center">
      <h1 className="text-2xl font-bold tracking-tight">{t('notFound.title')}</h1>
      <p className="text-muted">{t('notFound.body')}</p>
      <Link to="/" className="text-accent2 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent2">
        {t('common.backToDashboard')}
      </Link>
    </div>
  )
}
