import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Briefcase, Globe, Smartphone } from 'lucide-react'
import PageHead from '../components/PageHead'
import { categories, projects } from '../data/projects'

const icons = {
  'İşletme yazılımları': Briefcase,
  'Web siteleri': Globe,
  'Mobil uygulamalar': Smartphone,
}

function ProjectsPage() {
  const [active, setActive] = useState('Tümü')
  const list = active === 'Tümü' ? projects : projects.filter((p) => p.category === active)
  const linkClass = 'mt-6 inline-flex items-center gap-1.5 self-start font-mono text-xs text-brand transition hover:text-accentSoft'

  return (
    <>
      <PageHead
        eyebrow="Projeler"
        title="Öne çıkan projelerimiz"
        text="İşletme yazılımları, web siteleri ve mobil uygulamalar."
      />

      <section className="py-14 sm:py-20">
        <div className="container-main">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Kategoriye göre filtrele">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                aria-pressed={active === c}
                className={`rounded-full border px-4 py-2 text-sm transition ${active === c ? 'border-brand bg-brand text-ink' : 'border-edge text-mute hover:text-fg'}`}
              >
                {c} <span className="ml-1 font-mono text-[11px] opacity-70">{c === 'Tümü' ? projects.length : projects.filter((p) => p.category === c).length}</span>
              </button>
            ))}
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => {
              const Icon = icons[p.category]
              return (
                <li key={p.name} className="panel flex flex-col p-6 transition hover:border-brand/50">
                  <div className="flex items-center justify-between gap-3">
                    <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">{p.platform}</span>
                  </div>
                  <h2 className="mt-5 font-display text-xl font-semibold">{p.name}</h2>
                  <p className="mt-2 flex-1 text-sm leading-6 text-mute">{p.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded border border-edge px-2 py-1 font-mono text-[11px] text-mute">{t}</li>
                    ))}
                  </ul>
                  {p.to && <Link to={p.to} className={linkClass}>{p.cta} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>}
                  {p.href && <a href={p.href} target="_blank" rel="noreferrer" className={linkClass}>{p.cta} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>}
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}

export default ProjectsPage
