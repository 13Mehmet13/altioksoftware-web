import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Code2, Gauge, Wrench } from 'lucide-react'

const areas = [
  { icon: Code2, title: 'Yazılım', text: 'Flutter, FastAPI, React ve PostgreSQL ile uygulamalar geliştiriyorum. Tasarımdan yayına kadar süreci kendim yürütürüm.' },
  { icon: Gauge, title: 'Chip tuning', text: 'Araçlar için ECU yazılımı üzerine çalışıyorum. Motoru ve yazılımı birlikte okumak, işimi yazılım tarafında da besliyor.' },
  { icon: Wrench, title: 'Sahayı bilmek', text: 'Servis dünyasını yakından tanıdığım için yazdığım yazılımlar masadan değil, sahadaki gerçek ihtiyaçtan çıkıyor.' },
]

const works = [
  { name: 'AutoCare', text: 'Oto servisler için müşteri, araç, iş emri ve kasa yönetimi.', tech: 'Flutter · FastAPI · PostgreSQL', to: '/urunler' },
  { name: 'Jeneratör Servis Uygulaması', text: 'Cihaz kayıtları, imzalı servis formları ve parça stoğu.', tech: 'Flutter · Dart · PostgreSQL', to: '/jenerator-servis' },
  { name: 'Tatvan Evi Derneği', text: 'Kurumsal site ve içerik yönetim paneli. Canlıda çalışıyor.', tech: 'React · Express · PostgreSQL', href: 'https://tatvanevi.com' },
]

const principles = [
  { title: 'Ölç', text: 'Tahmine değil, veriye bakarım.' },
  { title: 'Kayda al', text: 'Her kritik işin izi ve geri dönüşü olur.' },
  { title: 'Doğrula', text: 'Sonucu test etmeden teslim etmem.' },
]

const str = (v) => <span className="text-emerald-300">'{v}'</span>

function ProfileCode() {
  const rows = [
    ['ad', str('Mehmet Altıok')],
    ['meslek', str('Bilgisayar Mühendisi')],
    ['ayrıca', str('Chip Tuner')],
    ['mobil', <>[{str('Flutter')}, {str('Dart')}]</>],
    ['web', <>[{str('React')}, {str('Next.js')}]</>],
    ['backend', <>[{str('FastAPI')}, {str('Express')}]</>],
    ['veri', str('PostgreSQL')],
  ]
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-edge bg-[#0a0e14] shadow-[0_30px_80px_-30px_rgba(46,163,255,0.4)]">
      <div className="flex items-center gap-3 border-b border-edge bg-raised px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <p className="font-mono text-xs text-mute">mehmet.ts</p>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-7 sm:p-6 sm:text-[13px]">
        <code>
          <span className="text-brand">const</span> kurucu = {'{'}
          {'\n'}
          {rows.map(([key, value]) => (
            <span key={key}>
              {'  '}
              <span className="text-accentSoft">{key}</span>: {value},{'\n'}
            </span>
          ))}
          {'}'}
        </code>
      </pre>
    </div>
  )
}

function FounderPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-edge">
        <img
          src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=65&bri=-20"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        <div className="container-main relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">Kurucu</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl">
              Mehmet<br /><span className="text-brand">Altıok</span>
            </h1>
            <p className="mt-6 font-mono text-sm text-fg">Bilgisayar Mühendisi · Yazılım Geliştirici · Chip Tuner</p>
            <p className="lead mt-5">
              Altıok Software’i, işletmelere sade ve güvenilir yazılımlar sunmak için kurdum. Yazılımı da motoru da aynı titizlikle okurum.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/iletisim" className="btn-primary">İletişime geç <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <a href="https://github.com/13Mehmet13" target="_blank" rel="noreferrer" className="btn-secondary">GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div className="absolute -inset-3 rounded-3xl bg-brand/15 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl border border-brand/30">
              <img
                src="/mehmet-altiok.jpg"
                alt="Mehmet Altıok"
                width="880"
                height="1100"
                className="block h-auto w-full brightness-110"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent px-5 pb-4 pt-16">
                <figcaption className="font-mono text-xs text-fg">
                  Mehmet Altıok <span className="text-brand">· Kurucu</span>
                </figcaption>
              </div>
            </div>
          </figure>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-main">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Ne yapıyorum</p>
              <h2 className="h2 mt-4">Hem kodu hem sahayı bilen biri.</h2>
            </div>
            <ProfileCode />
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {areas.map((a) => (
              <article key={a.title} className="panel p-7">
                <a.icon className="h-7 w-7 text-brand" aria-hidden="true" />
                <h3 className="mt-6 font-display text-xl font-semibold">{a.title}</h3>
                <p className="mt-3 text-sm leading-6 text-mute">{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-edge bg-surface py-16 sm:py-24">
        <div className="container-main">
          <p className="eyebrow">Öne çıkan işlerim</p>
          <ul className="mt-8 divide-y divide-edge border-y border-edge">
            {works.map((w, i) => {
              const inner = (
                <>
                  <span className="font-mono text-xs text-brand">0{i + 1}</span>
                  <span className="min-w-0">
                    <span className="block font-display text-xl font-semibold transition-colors group-hover:text-brand sm:text-2xl">{w.name}</span>
                    <span className="mt-1 block text-sm leading-6 text-mute">{w.text}</span>
                    <span className="mt-2 block font-mono text-[11px] text-mute">{w.tech}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-mute transition-colors group-hover:text-brand" aria-hidden="true" />
                </>
              )
              const cls = 'group grid grid-cols-[2rem_1fr_auto] items-start gap-4 py-6'
              return (
                <li key={w.name}>
                  {w.to ? <Link to={w.to} className={cls}>{inner}</Link> : <a href={w.href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-main">
          <p className="eyebrow">Çalışma şeklim</p>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-xl border border-edge bg-edge sm:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.title} className="bg-ink p-6">
                <p className="font-mono text-xs text-brand">0{i + 1}</p>
                <h3 className="mt-4 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-mute">{p.text}</p>
              </li>
            ))}
          </ol>
          <div className="panel mt-14 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="h2 max-w-xl">Birlikte çalışalım.</h2>
              <p className="lead mt-3">Yazılım ihtiyacınızı ya da aracınızla ilgili talebinizi yazın.</p>
            </div>
            <Link to="/iletisim" className="btn-primary shrink-0">Talep gönder</Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default FounderPage
