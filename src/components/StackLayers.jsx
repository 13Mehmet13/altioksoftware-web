import { useState } from 'react'
import { Cloud, Database, Monitor, Server, Webhook } from 'lucide-react'
import { integrations, layers, stackProjects } from '../data/stack'

const icons = { ui: Monitor, api: Webhook, server: Server, data: Database, infra: Cloud }

function StackLayers() {
  const [active, setActive] = useState(null)
  const uses = stackProjects.find((p) => p.name === active)?.uses

  const chip = (t) => (
    <li
      key={t}
      className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-[opacity,border-color] duration-300 ${
        !uses ? 'border-edge bg-ink text-fg' : uses.includes(t) ? 'border-brand bg-brand/15 text-fg shadow-[0_0_18px_-4px_rgba(46,163,255,0.7)]' : 'border-edge/60 text-mute/40'
      }`}
    >
      {t}
    </li>
  )

  const filter = (label, value) => (
    <button
      key={label}
      type="button"
      onClick={() => setActive(value)}
      aria-pressed={active === value}
      className={`rounded-full border px-4 py-2 text-sm transition-colors ${active === value ? 'border-brand bg-brand text-ink' : 'border-edge text-mute hover:text-fg'}`}
    >
      {label}
    </button>
  )

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Projenin kullandığı teknolojileri göster">
        {filter('Tüm yığın', null)}
        {stackProjects.map((p) => filter(p.name, p.name))}
      </div>

      <ol className="mt-8">
        {layers.map((l, i) => {
          const Icon = icons[l.id]
          const lit = !uses || l.tech.some((t) => uses.includes(t))
          return (
            <li key={l.id}>
              <div className={`grid gap-5 rounded-xl border bg-surface p-5 transition-colors duration-300 sm:p-6 md:grid-cols-[15rem_1fr] md:items-center ${uses && lit ? 'border-brand/50' : 'border-edge'} ${lit ? '' : 'opacity-50'}`}>
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand/30 bg-brand/10">
                    <Icon className="h-5 w-5 text-brand" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-mute">KATMAN {layers.length - i}</p>
                    <h3 className="font-display text-lg font-semibold">{l.title}</h3>
                    <p className="text-xs leading-5 text-mute">{l.note}</p>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2">{l.tech.map(chip)}</ul>
              </div>
              {l.link && (
                <div className="flex h-10 items-center gap-3 pl-[2.6rem] sm:pl-[2.85rem]" aria-hidden="true">
                  <span className="stack-wire" />
                  <span className="font-mono text-[10px] tracking-[0.2em] text-mute">{l.link}</span>
                </div>
              )}
            </li>
          )
        })}
      </ol>

      <div className="mt-4 flex flex-col gap-3 rounded-xl border border-dashed border-edge p-5 sm:flex-row sm:items-center sm:p-6">
        <p className="shrink-0 font-mono text-xs text-brand sm:w-[15rem]">Entegrasyonlar</p>
        <ul className="flex flex-wrap gap-2">{integrations.map(chip)}</ul>
      </div>
    </div>
  )
}

export default StackLayers
