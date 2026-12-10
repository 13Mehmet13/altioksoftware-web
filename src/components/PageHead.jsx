function PageHead({ eyebrow, title, text, children }) {
  return (
    <section className="relative border-b border-edge">
      <img
        src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=70"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
      <div className="container-main relative py-24 sm:py-32">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h1 mt-4 max-w-3xl">{title}</h1>
        {text && <p className="lead mt-5">{text}</p>}
        {children}
      </div>
    </section>
  )
}

export default PageHead
