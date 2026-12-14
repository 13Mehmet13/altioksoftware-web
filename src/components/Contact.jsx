import { useState } from 'react'

const field = 'w-full rounded-md border border-edge bg-ink px-4 py-3 text-base text-fg placeholder:text-mute outline-none transition-colors focus:border-brand'

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitted(false)
    setError('')
    setSending(true)

    const form = event.currentTarget
    const formData = new FormData(form)

    formData.append('_subject', 'Yeni Talep - Altıok Software')
    formData.append('_template', 'table')
    formData.append('_captcha', 'false')

    try {
      const response = await fetch('https://formsubmit.co/ajax/mehmetaltiok.ma@gmail.com', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Form gönderimi başarısız oldu.')
      }

      setSubmitted(true)
      form.reset()
    } catch (submitError) {
      setError('Gönderim sırasında bir sorun oluştu. Lütfen tekrar deneyin.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="iletisim" className="py-16 sm:py-24">
      <div className="container-main grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="order-2 lg:order-1">
          <h2 className="h2">Doğrudan ulaşın</h2>
          <p className="lead mt-4">Form doldurmak istemiyorsanız arayın ya da WhatsApp’tan yazın.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={`https://wa.me/905445259309?text=${encodeURIComponent('Merhaba, Altıok Software hakkında bilgi almak istiyorum.')}`} target="_blank" rel="noreferrer" className="btn-primary">WhatsApp’tan yaz</a>
            <a href="tel:+905445259309" className="btn-secondary">0544 525 93 09</a>
          </div>
          <dl className="mt-8 text-sm">
            <div className="flex items-center gap-4"><dt className="w-24 text-mute">E-posta</dt><dd><a href="mailto:mehmetaltiok.ma@gmail.com" className="inline-flex min-h-11 items-center break-all text-fg transition-colors hover:text-brand">mehmetaltiok.ma@gmail.com</a></dd></div>
            <div className="flex items-center gap-4"><dt className="w-24 text-mute">Instagram</dt><dd><a href="https://instagram.com/altioksoftware" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-fg transition-colors hover:text-brand">@altioksoftware</a></dd></div>
          </dl>
        </aside>

        <div className="panel order-1 p-6 sm:p-8 lg:order-2">
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="c-name" className="text-sm font-medium text-fg">Ad Soyad</label>
              <input id="c-name" required name="Ad Soyad" type="text" autoComplete="name" className={`${field} mt-2`} />
            </div>
            <div>
              <label htmlFor="c-phone" className="text-sm font-medium text-fg">Telefon</label>
              <input id="c-phone" required name="Telefon" type="tel" autoComplete="tel" inputMode="tel" className={`${field} mt-2`} />
            </div>
            <div>
              <label htmlFor="c-topic" className="text-sm font-medium text-fg">Konu</label>
              <select id="c-topic" name="Konu" className={`${field} mt-2`} defaultValue="AutoCare demo">
                <option>AutoCare demo</option>
                <option>Yazılım projesi</option>
                <option>Diğer</option>
              </select>
            </div>
            <div>
              <label htmlFor="c-company" className="text-sm font-medium text-fg">Firma (isteğe bağlı)</label>
              <input id="c-company" name="Firma" type="text" autoComplete="organization" className={`${field} mt-2`} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="c-msg" className="text-sm font-medium text-fg">Mesaj</label>
              <textarea id="c-msg" required name="Mesaj" rows="5" className={`${field} mt-2`} />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" disabled={sending} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
                {sending ? 'Gönderiliyor...' : 'Gönder'}
              </button>
            </div>
            {submitted && <p role="status" className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300 sm:col-span-2">Talebiniz alındı. En kısa sürede dönüş yapılacak.</p>}
            {error && <p role="alert" className="rounded-md border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300 sm:col-span-2">{error}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
