import PageHead from '../components/PageHead'
import StackLayers from '../components/StackLayers'
import CodeWindow from '../components/CodeWindow'

const principles = [
  { title: 'Basit kalır', text: 'Her özellik gerçek bir iş akışından çıkar. Gereksiz ekran yazılmaz.' },
  { title: 'Ölçülebilir', text: 'Kayıtlar tutulur, değişiklikler izlenir, sonuç rakamla görülür.' },
  { title: 'Sürdürülebilir', text: 'Okunur kod, belge ve düzenli yedekle uzun ömürlü ürün.' },
]

function TechnologiesPage() {
  return (
    <>
      <PageHead
        eyebrow="Teknoloji"
        title="Katmanlı mimari"
        text="Gerçek projelerimizde kullandığımız teknolojiler, arayüzden altyapıya beş katmanda."
      />
      <section className="py-16 sm:py-24">
        <div className="container-main">
          <StackLayers />
        </div>
      </section>
      <section className="border-t border-edge py-16 sm:py-24">
        <div className="container-main grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">Bir özellik, üç katman</p>
            <h2 className="h2 mt-4">“İş emri aç” düğmesinin arkası.</h2>
            <p className="lead mt-4">Mobil uygulama isteği gönderir, sunucu yetkiyi kontrol edip kaydeder, veritabanı kalıcı olarak saklar.</p>
          </div>
          <div className="min-w-0"><CodeWindow /></div>
        </div>
      </section>
      <section className="border-t border-edge bg-surface py-16 sm:py-24">
        <div className="container-main">
          <p className="eyebrow">Yaklaşım</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {principles.map((p) => (
              <div key={p.title} className="panel p-6 !bg-ink">
                <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-mute">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default TechnologiesPage
