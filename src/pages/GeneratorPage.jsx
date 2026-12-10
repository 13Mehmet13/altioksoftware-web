import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import { InkwellScrollComic } from '@/components/ui/inkwell-scroll-comic'

const unsplash = (id, w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

const blank = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"

// İlk kare saha fotoğrafı, devamı uygulamanın ekranları (örnek veriyle).
// Bileşenin dışında sabit durmalı; her çizimde yeniden oluşursa hikaye başa sarar
const images = {
  walk: unsplash('1473341304170-971dccb5ac1e', 1536, 1024),
  face: '/hikaye/jenerator-detay.jpg',
  steps: '/hikaye/jenerator-ozet.jpg',
  moon: blank,
  hand: '/hikaye/jenerator-liste.jpg',
  boot: '/hikaye/jenerator-form.jpg',
}

const captions = [
  'Bölüm I. Elektrik kesilir. Bütün gözler jeneratöre döner.',
  'Çalışması şart. Bunun yolu da düzenli servisten geçer.',
  'Teknisyen sahada: “Bu cihaza en son ne yapıldı?”',
  'Uygulama jeneratörün gücünü, çalışma saatini ve servis geçmişini gösterir.',
  'Kontrol formu telefonda doldurulur, parçalar stoktan eklenir.',
  'İmzalı PDF hazır. Defter de kâğıt da geride kaldı.',
]

const panelLabels = [
  'Birinci kare: gün batımında elektrik hatları',
  'İkinci kare: uygulamada bir jeneratörün çalışma saati ve servis geçmişi',
  'Üçüncü kare: uygulamanın özet ekranı ile parça stok listesi',
]

const blocks = [
  { title: 'Jeneratör kayıtları', text: 'Güç, çalışma saati, seri numaraları, bulunduğu yer ve müşteri bilgisi. Plaka etiketi kameradan okunur.' },
  { title: 'Servis formları', text: 'Periyodik kontrol ve servis bilgi formları telefonda doldurulur, imzalanır ve PDF olarak çıkar.' },
  { title: 'Stok takibi', text: 'Parça girişi, formda stoktan ekleme ve kritik seviyeye düşen kalemlerin uyarısı.' },
]

const features = ['Jeneratör listesi', 'Servis geçmişi', 'Periyodik kontrol formu', 'Servis bilgi formu', 'İmza ve PDF', 'Toplu çıktı', 'Kritik stok uyarısı', 'Android ve masaüstü']

function GeneratorPage() {
  return (
    <>
      <InkwellScrollComic
        className="isc-screens"
        height="min(calc(100svh - 4rem), 900px)"
        name="Jeneratör Servis"
        tagline="jeneratör stok ve servis takibi"
        outro="Saha servisi tek uygulamada."
        captions={captions}
        images={images}
        panelLabels={panelLabels}
      />

      <PageHead
        eyebrow="Uygulama"
        title="Jeneratör servis uygulaması"
        text="Jeneratör servisi veren işletmeler için cihaz kayıtlarını, servis formlarını ve parça stoğunu tek yerde toplar."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/iletisim" className="btn-primary">Demo talep et</Link>
          <Link to="/projeler" className="btn-secondary">Tüm projeler</Link>
        </div>
      </PageHead>

      <section className="py-16 sm:py-24">
        <div className="container-main grid gap-5 md:grid-cols-3">
          {blocks.map((b) => (
            <article key={b.title} className="panel p-6">
              <h2 className="font-display text-xl font-semibold">{b.title}</h2>
              <p className="mt-3 text-sm leading-6 text-mute">{b.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-edge bg-surface py-16 sm:py-24">
        <div className="container-main">
          <p className="eyebrow">Özellikler</p>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-xl border border-edge bg-edge sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <li key={f} className="bg-ink p-5 text-sm font-medium">{f}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default GeneratorPage
