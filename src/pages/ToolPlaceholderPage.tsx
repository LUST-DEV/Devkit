import { Link } from 'react-router'
import { useI18n } from '../i18n/I18nProvider'
import type { ToolDefinition } from '../tools/registry'

export function ToolPlaceholderPage({ tool }: { tool: ToolDefinition }) {
  const { t, tool: toolText } = useI18n()
  const text = toolText(tool)
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">{text.name}</h1>
      <p className="text-muted">{text.description}</p>
      <p className="rounded-md border border-edge bg-panel p-4 text-sm">{t('placeholder.notImplemented')}</p>
      <Link to="/tools" className="text-accent2 underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent2">
        {t('placeholder.back')}
      </Link>
    </div>
  )
}
