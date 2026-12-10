// Gerçek logo dosyası. Koyu zeminde okunması için parlaklığı ters çevrilir, mavi tonlar korunur.
function Logo({ className = 'h-8 w-auto' }) {
  return (
    <img
      src="/android-chrome-512x512.png"
      alt="Altıok Software logosu"
      width="512"
      height="512"
      className={`${className} [filter:invert(1)_hue-rotate(180deg)]`}
    />
  )
}

export default Logo
