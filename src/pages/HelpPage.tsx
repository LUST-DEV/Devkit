import { useOnboarding } from '../features/onboarding/OnboardingProvider'
import { useI18n } from '../i18n/I18nProvider'

export function HelpPage() {
  const { startTour } = useOnboarding()
  const { t } = useI18n()

  const shortcuts = [
    { id: 'search', keys: t('help.shortcut.search.keys'), action: t('help.shortcut.search.action') },
    { id: 'esc', keys: t('help.shortcut.esc.keys'), action: t('help.shortcut.esc.action') },
    { id: 'arrows', keys: t('help.shortcut.arrows.keys'), action: t('help.shortcut.arrows.action') },
  ]

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">{t('help.title')}</h1>

      <section aria-labelledby="help-tour" className="glass space-y-3 rounded-2xl p-5">
        <h2 id="help-tour" className="text-lg font-semibold">
          {t('help.tour.title')}
        </h2>
        <p className="text-sm text-muted">{t('help.tour.body')}</p>
        <button type="button" onClick={startTour} className="min-h-11 rounded-xl bg-accent px-4 text-sm font-medium text-white">
          {t('help.tour.start')}
        </button>
      </section>

      <section aria-labelledby="help-shortcuts" className="glass space-y-3 rounded-2xl p-5">
        <h2 id="help-shortcuts" className="text-lg font-semibold">
          {t('help.shortcuts.title')}
        </h2>
        <dl className="divide-y divide-edge text-sm">
          {shortcuts.map((shortcut) => (
            <div key={shortcut.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <dt className="font-mono">{shortcut.keys}</dt>
              <dd className="text-muted">{shortcut.action}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="text-sm text-muted">{t('help.footer')}</p>
    </div>
  )
}
