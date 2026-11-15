import { ToolCard } from '../components/ToolCard'
import { useI18n } from '../i18n/I18nProvider'
import { tools } from '../tools/registry'

export function ToolsPage() {
  const { t } = useI18n()
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">{t('tools.title')}</h1>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-3">
        {tools.map((tool, index) => (
          <li key={tool.id}>
            <ToolCard tool={tool} isFirst={index === 0} />
          </li>
        ))}
      </ul>
    </div>
  )
}
