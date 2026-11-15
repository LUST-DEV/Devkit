import type { MessageKey, Params } from '../../i18n/i18n'
import { tools } from '../../tools/registry'
import type { ToolDefinition } from '../../tools/registry'
import type { SearchEntry } from './search'

type Translate = (key: MessageKey, params?: Params) => string
type ToolText = (tool: ToolDefinition) => { name: string; description: string }

// The searchable entries, in the language of the interface.
export function buildEntries(t: Translate, toolText: ToolText): SearchEntry[] {
  return [
    ...tools.map((tool): SearchEntry => {
      const text = toolText(tool)
      return {
        id: tool.id,
        title: text.name,
        description: text.description,
        group: 'Tools',
        route: tool.route,
        keywords: [tool.category, tool.id],
      }
    }),
    {
      id: 'dashboard',
      title: t('entries.dashboard.title'),
      description: t('entries.dashboard.description'),
      group: 'Pages',
      route: '/',
      keywords: ['home', 'favorites', 'recent'],
    },
    {
      id: 'tools',
      title: t('entries.tools.title'),
      description: t('entries.tools.description'),
      group: 'Pages',
      route: '/tools',
      keywords: ['list', 'catalog'],
    },
    {
      id: 'settings',
      title: t('entries.settings.title'),
      description: t('entries.settings.description'),
      group: 'Pages',
      route: '/settings',
      keywords: ['theme', 'dark', 'light', 'effects', 'appearance', 'privacy', 'language'],
    },
    {
      id: 'help',
      title: t('entries.help.title'),
      description: t('entries.help.description'),
      group: 'Pages',
      route: '/help',
      keywords: ['documentation', 'shortcuts', 'faq', 'support'],
    },
  ]
}
