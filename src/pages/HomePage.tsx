import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ParallaxComponent } from '@/components/ui/parallax-scrolling'
import Logo from '../components/Logo'
import StackLayers from '../components/StackLayers'
import { projects } from '../data/projects'

function HomePage() {
  return (
    <>
      <ParallaxComponent
        title={
          <span className="flex flex-col items-center">
            <Logo className="h-[0.95em] w-[0.95em] drop-shadow-none" />
            <span className="mt-[0.08em] block text-[0.7em]">ALTIOK</span>
            <span className="mt-[0.3em] block pl-[0.5em] text-[0.24em] font-semibold tracking-[0.5em] text-accentSoft">SOFTWARE</span>
          </span>
        }
        intro={
          <div className="container-main text-center [text-shadow:0_1px_12px_rgba(6,8,12,0.9)]">
            <h1 className="mx-auto max-w-3xl font-display text-2xl font-semibold leading-tight text-fg [text-wrap:balance] sm:text-4xl">
              İşletmeniz için modern, düzenli yazılım
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-fg/85 sm:text-base">
              Oto servis, jeneratör servisi, dernek ve diğer işletmeler için mobil uygulama, web sitesi ve yönetim paneli geliştiriyoruz.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 [text-shadow:none] sm:flex-row">
              <Link to="/iletisim" className="btn-primary">Demo talep et <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/projeler" className="btn-secondary">Projeleri incele</Link>
            </div>
          </div>
        }
      />

      <section className="py-12 sm:py-20">
        <div className="container-main">
          <Link to="/urunler" className="group relative block overflow-hidden rounded-2xl border border-edge">
            <img
              src="https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=1600&h=900&q=75"
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-50 transition-opacity duration-300 group-hover:opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
            <div className="relative max-w-xl p-8 sm:p-14">
              <p className="eyebrow">Öne çıkan · AutoCare</p>
              <h2 className="h2 mt-4">Akıllı araç servis takibi</h2>
              <p className="lead mt-4">Araç servise girer, kaydı açılır, iş adım adım takip edilir, müşteriye bildirim gider.</p>
              <span className="btn-primary mt-8">Hikayeyi izle <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
            </div>
          </Link>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-main">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Projeler</p>
              <h2 className="h2 mt-4">Yaptığımız işler</h2>
            </div>
            <Link to="/projeler" className="btn-secondary">{projects.length} projenin tamamı <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.filter((p) => ['Jeneratör Servis Uygulaması', 'Tatvan Evi Derneği', 'Oto servis web sitesi'].includes(p.name)).map((p) => (
              <li key={p.name} className="panel p-6">
                <p className="font-mono text-xs text-brand">{p.platform}</p>
                <h3 className="mt-4 font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm leading-6 text-mute">{p.text}</p>
                {p.to && <Link to={p.to} className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-brand transition-colors hover:text-accentSoft">{p.cta} →</Link>}
                {p.href && <a href={p.href} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-brand transition-colors hover:text-accentSoft">{p.cta} ↗</a>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-edge bg-surface/40 py-20 sm:py-28">
        <div className="container-main">
          <p className="eyebrow">Teknoloji yığını</p>
          <h2 className="h2 mt-4 max-w-2xl">Katman katman nasıl kuruyoruz</h2>
          <p className="lead mt-4">Bir proje seçin, hangi katmanda ne kullandığımızı görün.</p>
          <div className="mt-10"><StackLayers /></div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-main">
          <div className="panel flex flex-col items-start justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div>
              <h2 className="h2 max-w-xl">Bir projeniz mi var?</h2>
              <p className="lead mt-3">Kısa bir görüşmeyle ihtiyacınızı dinler, size uygun planı paylaşırız.</p>
            </div>
            <Link to="/iletisim" className="btn-primary shrink-0">İletişime geç</Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
