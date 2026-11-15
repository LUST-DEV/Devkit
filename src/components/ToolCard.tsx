import { Star } from 'lucide-react'
import { Link } from 'react-router'
import { useToolHistory } from '../features/toolHistory/ToolHistoryProvider'
import { useI18n } from '../i18n/I18nProvider'
import type { ToolDefinition } from '../tools/registry'

interface ToolCardProps {
  tool: ToolDefinition
  // Marks the card the guided tour points at.
  isFirst?: boolean
}

export function ToolCard({ tool, isFirst = false }: ToolCardProps) {
  const Icon = tool.icon
  const { favorites, toggleFavorite } = useToolHistory()
  const { t, tool: toolText } = useI18n()
  const text = toolText(tool)
  const isFavorite = favorites.includes(tool.id)

  return (
    <div className="relative h-full">
      <Link
        to={tool.route}
        data-tour={isFirst ? 'tool-first' : undefined}
        className="glass flex h-full items-start gap-4 rounded-2xl p-4 pr-16 transition duration-200 hover:-translate-y-0.5 hover:border-accent2"
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-edge text-accent2">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <span className="min-w-0">
          <span className="block font-semibold">{text.name}</span>
          <span className="block text-sm text-muted">{text.description}</span>
          {tool.availability === 'planned' && (
            <span className="mt-2 inline-block rounded-full border border-edge px-2 py-0.5 text-xs text-muted">{t('common.comingSoon')}</span>
          )}
        </span>
      </Link>
      <button
        type="button"
        data-tour={isFirst ? 'favorite-first' : undefined}
        aria-pressed={isFavorite}
        aria-label={t('tool.favorite', { name: text.name })}
        onClick={() => toggleFavorite(tool.id)}
        className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-edge hover:text-fg"
      >
        <Star aria-hidden="true" className={`h-5 w-5 ${isFavorite ? 'fill-current text-accent2' : ''}`} />
      </button>
    </div>
  )
}
