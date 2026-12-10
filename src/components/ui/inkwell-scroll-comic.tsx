"use client"

import * as React from "react"
import { Pause, Play } from "lucide-react"

/**
 * Inkwell Comic
 *
 * A comic that tells itself. It stays in place and plays on a loop: the first panel
 * opens like a page, the camera pulls back, close-up insets slide in from the sides
 * and typewriter captions type themselves. The inset grows into the next panel while
 * the old one tilts away; a glow rises over the third panel; and the camera finally
 * pushes into a disc which floods the frame and becomes the last screen.
 *
 * DOM + CSS only. Uses lucide-react for the play/pause button.
 * Colours and fonts are matched to the Altıok Software theme.
 */

export type ComicLink = { label: string; href: string }

export type ComicImages = {
  /** 3:2, first panel */
  walk: string
  /** 2:3, second panel */
  face: string
  /** 3:2, third panel */
  steps: string
  /** square layer that rises over the third panel */
  moon: string
  /** close-up insets */
  hand: string
  boot: string
}

export type InkwellScrollComicProps = {
  /** Height of the frame. Give it a definite length. */
  height?: number | string
  /** The title inked into the first panel's sky. */
  name?: string
  /** Line under the outro, after the name. */
  tagline?: string
  /** Captions, in reading order (six of them). */
  captions?: string[]
  /** The line on the last screen. */
  outro?: string
  /** The one filled call to action, top right. */
  cta?: ComicLink
  images?: ComicImages
  /** Screen reader descriptions of the three panels. */
  panelLabels?: [string, string, string]
  className?: string
}

const PAPER = "#06080c"
const INK = "#e9eef6"
const ACCENT = "#2ea3ff"
const DISC_COLOR = "#0a4a8a"
const CREAM = "#f4f8fd"

const SERIF = '"Chakra Petch", system-ui, sans-serif'
const TYPE = '"Geist Mono", ui-monospace, Menlo, monospace'

const unsplash = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`

const glow =
  "data:image/svg+xml," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><radialGradient id='g'><stop offset='0' stop-color='#bfe3ff'/><stop offset='.35' stop-color='#2ea3ff' stop-opacity='.75'/><stop offset='1' stop-color='#2ea3ff' stop-opacity='0'/></radialGradient></defs><circle cx='50' cy='50' r='50' fill='url(#g)'/></svg>",
  )

const DEFAULT_IMAGES: ComicImages = {
  walk: unsplash("1625047509248-ec889cbff17f", 1536, 1024),
  face: unsplash("1619642751034-765dfdf7c58e", 1024, 1536),
  steps: unsplash("1487754180451-c456f719a1fc", 1536, 1024),
  moon: glow,
  hand: unsplash("1530046339160-ce3e530c7d2f", 500, 520),
  boot: unsplash("1486262715619-67b85e0b08d3", 500, 520),
}

const DEFAULT_CAPTIONS = [
  "Bölüm I. Servis günü erken başlar: kapıda araçlar, elde bir defter.",
  "Araç içeri alınır. AutoCare’de plakasıyla kaydı açılır.",
  "Sonra o soru gelir: “Aracım ne durumda?”",
  "AutoCare müşteriyi, aracı ve servis geçmişini tek ekranda gösterir.",
  "İş emri adım adım takip edilir. Cari ve kasa kaydı da yanında.",
  "İş bitince PDF servis formu hazır, müşteriye bildirim gider.",
]

const DEFAULT_LABELS: [string, string, string] = [
  "Birinci kare: araçların bakıma alındığı bir servis atölyesi",
  "İkinci kare: servis ustası araç üzerinde çalışıyor",
  "Üçüncü kare: bakımı yapılan bir motor",
]

const DEFAULT_CTA: ComicLink = { label: "Demo talep et", href: "/iletisim" }

/* Image sizes and the points the camera cares about, in image fractions. */
const WALK = { w: 1536, h: 1024, fx: 0.52, fy: 0.6 }
const FACE = { w: 1024, h: 1536, fx: 0.5, fy: 0.4 }
const STEPS = { w: 1536, h: 1024, fx: 0.5, fy: 0.55 }
/* in panel 3: the glow layer's box, and the disc (centre and radius) */
const MOON = { x: 596 / 1536, y: 19 / 1024, s: 341 / 1536 }
const DISC = { x: 765.3 / 1536, y: 440.8 / 1024, r: 56 / 1536 }

// #region timeline
export const iscClamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
/** 0 before a, 1 after b, linear between. */
export const iscSpan = (p: number, a: number, b: number) => iscClamp((p - a) / (b - a))
export const iscEaseOut = (t: number) => 1 - Math.pow(1 - t, 3)
export const iscEaseInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
export const iscLerp = (a: number, b: number, t: number) => a + (b - a) * t
/** How many characters of a caption are typed at progress t. */
export const iscTyped = (len: number, t: number) => Math.round(len * iscClamp(t))

/** [seconds, progress] keyframes. Flat stretches give the reader time to read. The last one loops. */
export const ISC_PLAYBACK: [number, number][] = [
  [0, 0], [2, 0], [3, 0.05], [5.5, 0.06], [8, 0.255], [11, 0.27], [14.5, 0.535],
  [18.5, 0.548], [22.5, 0.8], [26.5, 0.8], [29.5, 1], [34, 1],
]
export function iscProgressAt(seconds: number) {
  for (let i = 1; i < ISC_PLAYBACK.length; i++) {
    const [t1, p1] = ISC_PLAYBACK[i]
    if (seconds <= t1) {
      const [t0, p0] = ISC_PLAYBACK[i - 1]
      return iscLerp(p0, p1, iscSpan(seconds, t0, t1))
    }
  }
  return 1
}

/** Story beats, as fractions of the timeline. Exits finish before the next entrance. */
export const ISC_BEATS = {
  pullBack: [0, 0.1],
  cap: [[0, 0.05], [0.19, 0.25], [0.42, 0.47], [0.47, 0.53], [0.68, 0.73], [0.75, 0.8]],
  handIn: [0.07, 0.13],
  faceIn: [0.14, 0.2],
  aOut: [0.28, 0.38],
  faceGrow: [0.3, 0.42],
  bOut: [0.55, 0.61],
  cIn: [0.6, 0.68],
  moonRise: [0.61, 0.74],
  bootIn: [0.71, 0.77],
  push: [0.8, 0.93],
  flood: [0.88, 0.95],
  outro: [0.94, 0.995],
} as const

/**
 * Camera: where an image of size (iw, ih) sits inside a frame (fw, fh) when it covers
 * the frame at zoom z, with its focal point (fx, fy) as near the frame's centre as the
 * edges allow. Returns the image's box in frame pixels: it is laid out at that size,
 * never scaled up with a transform.
 */
export function iscCover(iw: number, ih: number, fw: number, fh: number, z: number, fx: number, fy: number) {
  const s = Math.max(fw / iw, fh / ih) * z
  const w = iw * s, h = ih * s
  const x = iscClamp(fw / 2 - fx * w, fw - w, 0)
  const y = iscClamp(fh / 2 - fy * h, fh - h, 0)
  return { x, y, w, h }
}
// #endregion

const ISC_CSS = `
.isc-root { position: relative; width: 100%; overflow: hidden; font-family: var(--isc-type); }
.isc-root *, .isc-root *::before, .isc-root *::after { box-sizing: border-box; }
.isc-stage { position: relative; width: 100%; height: 100%; overflow: hidden; perspective: 1400px; }
.isc-grain { position: absolute; inset: 0; pointer-events: none; opacity: 0.6; background-image: radial-gradient(rgba(140,180,230,0.09) 1px, transparent 1px); background-size: 4px 4px; }
.isc-nav { position: absolute; left: 0; right: 0; top: 0; height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 18px; padding: 0 var(--isc-g); z-index: 60; }
.isc-ch { font-size: 12px; letter-spacing: 0.08em; color: var(--isc-ink); opacity: 0.7; transition: color 0.5s; }
.isc-cta { display: inline-flex; align-items: center; gap: 10px; height: 38px; padding: 0 18px; background: var(--isc-accent); color: var(--isc-paper); font-family: var(--isc-type); font-size: 13px; font-weight: 500; text-decoration: none; border-radius: 6px; transition: transform 0.35s cubic-bezier(.2,.8,.2,1); }
.isc-cta:hover, .isc-cta:focus-visible { transform: translateY(-1px); }
.isc-cta:focus-visible { outline: 2px solid var(--isc-ink); outline-offset: 3px; }
.isc-panel { position: absolute; left: 0; top: 0; transform-origin: 50% 0%; }
.isc-frame { position: absolute; inset: 0; overflow: hidden; background: #0c1118; border: 2px solid var(--isc-ink); border-radius: 4px; box-shadow: 0 30px 70px -30px rgba(46,163,255,0.45); }
.isc-cam { position: absolute; left: 0; top: 0; }
.isc-img { position: absolute; display: block; max-width: none; user-select: none; -webkit-user-drag: none; pointer-events: none; }
.isc-frame .isc-img { filter: saturate(0.75) contrast(1.08) brightness(0.85); }
/* II. ve III. kare uygulama ekranıysa renkleri olduğu gibi kalır */
.isc-screens .isc-panel ~ .isc-panel .isc-frame .isc-img { filter: none; }
.isc-inset { position: absolute; left: 0; top: 0; overflow: hidden; background: #0c1118; border: 2px solid var(--isc-ink); box-shadow: 6px 6px 0 rgba(46,163,255,0.45); z-index: 4; }
.isc-cap { position: absolute; left: 0; top: 0; z-index: 6; display: grid; margin: 0; padding: 9px 12px 10px; background: var(--isc-cream); border: 1.5px solid var(--isc-paper); color: var(--isc-paper); font-size: var(--isc-cap-fs); line-height: 1.45; box-shadow: 4px 4px 0 rgba(46,163,255,0.55); }
.isc-cap > span { grid-area: 1 / 1; }
.isc-cap .isc-ghost { visibility: hidden; }
.isc-caret { display: inline-block; width: 0.55em; height: 1em; margin-left: 1px; vertical-align: -0.12em; background: var(--isc-paper); animation: isc-blink 0.9s steps(1) infinite; }
@keyframes isc-blink { 50% { opacity: 0; } }
.isc-title { position: absolute; left: 0; top: 0; z-index: 5; margin: 0; font-family: var(--isc-serif); font-weight: 700; line-height: 0.9; letter-spacing: 0.01em; color: var(--isc-cream); text-shadow: 0 6px 30px rgba(0,0,0,0.7); white-space: nowrap; }
.isc-title-ch { display: inline-block; }
.isc-disc { position: absolute; left: 0; top: 0; border-radius: 50%; background: var(--isc-disc); z-index: 40; pointer-events: none; }
.isc-outro { position: absolute; left: 0; right: 0; z-index: 50; margin: 0; padding: 0 var(--isc-g); text-align: center; color: var(--isc-cream); }
.isc-outro-t { display: block; font-family: var(--isc-serif); font-weight: 600; line-height: 1.08; }
.isc-outro-s { display: block; margin-top: 18px; font-family: var(--isc-type); font-size: 14px; opacity: 0.85; }
.isc-toggle { position: absolute; left: var(--isc-g); bottom: 6px; z-index: 60; display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; padding: 0; border-radius: 50%; border: 1px solid rgba(233,238,246,0.35); background: rgba(6,8,12,0.7); color: var(--isc-ink); cursor: pointer; }
.isc-toggle:focus-visible { outline: 2px solid var(--isc-accent); outline-offset: 2px; }
.isc-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
@media (prefers-reduced-motion: reduce) { .isc-caret { animation: none; } .isc-cta { transition: none; } }
`

type Box = { x: number; y: number; w: number; h: number }

export function InkwellScrollComic({
  height = "min(100svh, 900px)",
  name = "AutoCare",
  tagline = "akıllı araç servis takibi",
  captions = DEFAULT_CAPTIONS,
  outro = "Servisinizin tamamı tek ekranda.",
  cta = DEFAULT_CTA,
  images = DEFAULT_IMAGES,
  panelLabels = DEFAULT_LABELS,
  className,
}: InkwellScrollComicProps) {
  const rootRef = React.useRef(null as HTMLDivElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const aRef = React.useRef(null as HTMLDivElement | null)
  const bRef = React.useRef(null as HTMLDivElement | null)
  const cRef = React.useRef(null as HTMLDivElement | null)
  const capRefs = React.useRef([] as (HTMLParagraphElement | null)[])
  const typedRefs = React.useRef([] as (HTMLSpanElement | null)[])
  const discRef = React.useRef(null as HTMLDivElement | null)
  const outroRef = React.useRef(null as HTMLParagraphElement | null)
  const chRef = React.useRef(null as HTMLSpanElement | null)
  const [paused, setPaused] = React.useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const pausedRef = React.useRef(paused)
  pausedRef.current = paused

  React.useEffect(() => {
    const root = rootRef.current, stage = stageRef.current
    const A = aRef.current, Bp = bRef.current, C = cRef.current, disc = discRef.current, outroEl = outroRef.current
    if (!root || !stage || !A || !Bp || !C || !disc || !outroEl) return
    const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const q = (el: Element, s: string) => el.querySelector(s) as HTMLElement
    const aCam = q(A, ".isc-cam"), bCam = q(Bp, ".isc-cam"), cCam = q(C, ".isc-cam")
    const aImg = q(A, ".isc-img"), bImg = q(Bp, ".isc-img"), cImg = q(C, "[data-isc-steps]"), moon = q(C, "[data-isc-moon]")
    const title = q(A, ".isc-title")
    const titleChars = Array.from(title.querySelectorAll(".isc-title-ch")) as HTMLElement[]
    const hand = q(A, "[data-isc-hand]"), boot = q(C, "[data-isc-boot]")
    const handImg = q(hand, "img"), bootImg = q(boot, "img")
    const B = ISC_BEATS

    let W = 0, H = 0, G = 32, portrait = false
    let wide: Box = { x: 0, y: 0, w: 0, h: 0 }, tall: Box = { x: 0, y: 0, w: 0, h: 0 }
    let insetW = 0

    const layout = () => {
      const r = stage.getBoundingClientRect()
      W = r.width
      H = r.height
      G = W < 640 ? 16 : 32
      portrait = W < H * 0.9
      root.style.setProperty("--isc-g", G + "px")
      const top = 64, bottom = W < 640 ? 44 : 40
      const aw = W - G * 2, ah = H - top - bottom
      // wide panels: 3:2 where it fits, taller crops on phones
      let fw = Math.min(aw, ah * 1.5), fh = fw / 1.5
      if (portrait) { fw = aw; fh = Math.min(ah, fw * 1.3) }
      wide = { x: (W - fw) / 2, y: top + (ah - fh) / 2, w: fw, h: fh }
      // the portrait panel
      let tw = Math.min(aw, ah * 0.72), th = tw / 0.72
      if (portrait) { tw = aw; th = Math.min(ah, tw * 1.35) }
      tall = { x: (W - tw) / 2, y: top + (ah - th) / 2, w: tw, h: th }
      insetW = Math.max(92, Math.min(wide.w * (portrait ? 0.3 : 0.2), 230))
      root.style.setProperty("--isc-cap-fs", (W < 640 ? 12 : W < 1100 ? 13 : 14) + "px")
      for (const P of [A, C]) {
        P.style.width = wide.w + "px"
        P.style.height = wide.h + "px"
      }
      for (const [el, im] of [[hand, handImg], [boot, bootImg]] as [HTMLElement, HTMLElement][]) {
        el.style.width = insetW + "px"
        el.style.height = insetW * 1.035 + "px"
        im.style.width = "100%"
        im.style.height = "100%"
        im.style.objectFit = "cover"
      }
      // the title fills most of the first panel's sky
      title.style.fontSize = "100px"
      const tw0 = title.getBoundingClientRect().width || 300
      title.style.fontSize = Math.min((wide.w * (portrait ? 0.78 : 0.5) * 100) / tw0, wide.h * 0.3) + "px"
      const ts = parseFloat(title.style.fontSize)
      title.style.transform = "translate3d(" + (wide.w * 0.05).toFixed(1) + "px," + (wide.h * 0.06 + ts * 0.08).toFixed(1) + "px,0)"
      outroEl.style.top = H * 0.36 + "px"
      const ot = q(outroEl, ".isc-outro-t")
      ot.style.fontSize = Math.min(W * (portrait ? 0.09 : 0.055), H * 0.1) + "px"
      placeCaps()
    }

    /* captions: [panel, left frac or null, top frac or null, right frac, bottom frac, max width frac] */
    const capPlace = () => {
      const narrowB = W < tall.w + 2 * 280 + G * 2
      return [
        { p: A, l: null, t: 0.06, r: 0.04, b: null, mw: portrait ? 0.6 : 0.36 },
        { p: A, l: portrait ? 0.08 : 0.3, t: null, r: null, b: 0.06, mw: portrait ? 0.62 : 0.34 },
        narrowB ? { p: Bp, l: 0.05, t: 0.05, r: null, b: null, mw: 0.7 } : { p: Bp, l: -0.04, t: 0.22, r: null, b: null, mw: 0.5, outside: "left" },
        narrowB ? { p: Bp, l: null, t: null, r: 0.05, b: 0.05, mw: 0.8 } : { p: Bp, l: null, t: null, r: -0.04, b: 0.16, mw: 0.62, outside: "right" },
        { p: C, l: 0.04, t: 0.06, r: null, b: null, mw: portrait ? 0.5 : 0.28 },
        { p: C, l: 0.04, t: null, r: null, b: 0.06, mw: portrait ? 0.5 : 0.3 },
      ] as { p: HTMLElement; l: number | null; t: number | null; r: number | null; b: number | null; mw: number; outside?: string }[]
    }
    const placeCaps = () => {
      const pl = capPlace()
      capRefs.current.forEach((el, i) => {
        const c = pl[i]
        if (!el || !c) return
        const pw = c.p === Bp ? tall.w : wide.w, ph = c.p === Bp ? tall.h : wide.h
        const mw = c.outside ? Math.min(300, (W - tall.w) / 2 - G - 12) : pw * c.mw
        el.style.maxWidth = Math.max(150, mw) + "px"
        el.style.width = "max-content"
        const bw = el.offsetWidth, bh = el.offsetHeight
        let x: number, y: number
        if (c.outside === "left") x = -bw - 22
        else if (c.outside === "right") x = pw + 22
        else x = c.l !== null ? c.l * pw : pw - (c.r || 0) * pw - bw
        if (c.t !== null) y = c.t * ph
        else y = ph - (c.b || 0) * ph - bh
        // phones: the first caption sits under the title instead of beside it
        if (i === 0 && portrait) {
          const fs = parseFloat(title.style.fontSize) || 60
          x = pw * 0.05
          y = ph * 0.06 + fs * 0.08 + fs * 1.0 + 10
        }
        el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)"
      })
    }

    const ro = new ResizeObserver(layout)
    ro.observe(stage)
    layout()
    if (document.fonts) document.fonts.ready.then(layout)

    // hareketi azaltmayı açan kullanıcıda ilk sahne sabit başlar, isterse oynatır
    let elapsed = still ? 5 : 0, last = performance.now(), raf = 0, onScreen = true
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting })
    io.observe(root)

    const cam = (camEl: HTMLElement, img: HTMLElement, I: { w: number; h: number }, fw: number, fh: number, z: number, fx: number, fy: number) => {
      const c = iscCover(I.w, I.h, fw, fh, z, fx, fy)
      camEl.style.width = c.w + "px"
      camEl.style.height = c.h + "px"
      camEl.style.transform = "translate3d(" + c.x.toFixed(2) + "px," + c.y.toFixed(2) + "px,0)"
      img.style.width = c.w + "px"
      img.style.height = c.h + "px"
      return c
    }
    const place = (el: HTMLElement, x: number, y: number, extra = "") => {
      el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)" + extra
    }

    const frame = (now: number) => {
      // ekranda görünmüyorken hiçbir şey hesaplanmaz, sayfa kaydırması rahat kalır
      if (!onScreen) { last = now; raf = requestAnimationFrame(frame); return }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!pausedRef.current) elapsed += Math.max(0, dt)
      if (elapsed >= ISC_PLAYBACK[ISC_PLAYBACK.length - 1][0]) elapsed = 0
      const p = iscProgressAt(elapsed)
      const intro = iscClamp(elapsed / 2.2)

      // ---- panel A: opens like a page, the camera pulls back ----
      const open = iscEaseOut(iscSpan(intro, 0.02, 0.4))
      const aOut = iscEaseInOut(iscSpan(p, B.aOut[0], B.aOut[1]))
      A.style.clipPath = open < 1 ? "inset(0 0 " + ((1 - open) * 100).toFixed(2) + "% 0)" : ""
      place(A, wide.x, wide.y - aOut * (wide.y + wide.h + 40), " rotateX(" + (aOut * 32).toFixed(2) + "deg)")
      A.style.visibility = aOut >= 1 ? "hidden" : "visible"
      const zA = iscLerp(1.3, 1.12, iscEaseOut(iscSpan(intro, 0.05, 0.9))) - 0.12 * iscEaseInOut(iscSpan(p, B.pullBack[0], B.pullBack[1])) + 0.06 * iscSpan(p, B.pullBack[1], B.aOut[1])
      cam(aCam, aImg, WALK, wide.w, wide.h, zA, WALK.fx, WALK.fy)
      titleChars.forEach((ch, i) => {
        const k = iscEaseOut(iscSpan(intro, 0.3 + i * 0.04, 0.6 + i * 0.04))
        ch.style.opacity = String(k)
        ch.style.transform = "translate3d(0," + ((1 - k) * 0.25).toFixed(3) + "em,0)"
      })
      const handK = iscEaseOut(iscSpan(p, B.handIn[0], B.handIn[1]))
      place(hand, -Math.min(insetW * 0.22, wide.x - 8) - (1 - handK) * (wide.x + insetW * 1.2), wide.h * 0.5, " rotate(" + ((1 - handK) * -10 - 2).toFixed(2) + "deg)")
      hand.style.visibility = handK > 0 ? "visible" : "hidden"

      // ---- the inset, which grows into panel B ----
      const faceK = iscEaseOut(iscSpan(p, B.faceIn[0], B.faceIn[1]))
      const grow = iscEaseInOut(iscSpan(p, B.faceGrow[0], B.faceGrow[1]))
      const bOut = iscEaseInOut(iscSpan(p, B.bOut[0], B.bOut[1]))
      const iw = insetW * 1.05, ih = iw * 1.25
      const ix = wide.x + wide.w - iw + Math.min(iw * 0.22, W - wide.x - wide.w - 8) + (1 - faceK) * (W - wide.x - wide.w + iw * 1.2)
      const iy = wide.y + wide.h * 0.36
      const bx = iscLerp(ix, tall.x, grow), by = iscLerp(iy, tall.y, grow) - bOut * (tall.y + tall.h + 40)
      const bw = iscLerp(iw, tall.w, grow), bh = iscLerp(ih, tall.h, grow)
      Bp.style.width = bw + "px"
      Bp.style.height = bh + "px"
      place(Bp, bx, by, " rotate(" + ((1 - grow) * 3).toFixed(2) + "deg) rotateX(" + (bOut * 28).toFixed(2) + "deg)")
      Bp.style.visibility = faceK > 0 && bOut < 1 ? "visible" : "hidden"
      const zB = iscLerp(2.1, 1.0, grow) + 0.05 * iscSpan(p, B.faceGrow[1], B.bOut[0])
      cam(bCam, bImg, FACE, bw, bh, zB, iscLerp(0.52, FACE.fx, grow), iscLerp(0.35, FACE.fy, grow))

      // ---- panel C: rises in, the glow rises over it ----
      const cIn = iscEaseOut(iscSpan(p, B.cIn[0], B.cIn[1]))
      // a dolly-in that keeps accelerating, so it reads as the camera falling into the disc
      const pushT = iscSpan(p, B.push[0], B.push[1])
      const push = pushT * pushT
      const aim = iscEaseInOut(pushT)
      place(C, wide.x, wide.y + (1 - cIn) * (H - wide.y + 40), " rotateX(" + ((1 - cIn) * -18).toFixed(2) + "deg)")
      C.style.visibility = cIn > 0 ? "visible" : "hidden"
      const zC = 1.0 + 1.6 * push
      const cc = cam(cCam, cImg, STEPS, wide.w, wide.h, zC, iscLerp(STEPS.fx, DISC.x, aim), iscLerp(STEPS.fy, DISC.y, aim))
      // motion blur grows with the push and hides the upscale's softness
      const blur = iscSpan(pushT, 0.25, 1) * 9
      cImg.style.filter = blur > 0.05 ? "blur(" + blur.toFixed(2) + "px)" : ""
      const rise = iscEaseOut(iscSpan(p, B.moonRise[0], B.moonRise[1]))
      moon.style.width = cc.w * MOON.s + "px"
      moon.style.height = cc.w * MOON.s + "px"
      moon.style.opacity = String(rise)
      place(moon, cc.w * MOON.x, cc.h * MOON.y + (1 - rise) * cc.h * 0.62)
      const bootK = iscEaseOut(iscSpan(p, B.bootIn[0], B.bootIn[1]))
      place(boot, wide.w - insetW + Math.min(insetW * 0.22, W - wide.x - wide.w - 8) + (1 - bootK) * (W - wide.x - wide.w + insetW * 1.3), wide.h * 0.44, " rotate(" + ((1 - bootK) * 10 + 2).toFixed(2) + "deg)")
      boot.style.visibility = bootK > 0 ? "visible" : "hidden"

      // ---- the disc: a vector circle that floods the page ----
      const flood = iscEaseInOut(iscSpan(p, B.flood[0], B.flood[1]))
      if (cIn >= 1 && p >= B.flood[0]) {
        const cx = wide.x + cc.x + DISC.x * cc.w, cy = wide.y + cc.y + DISC.y * cc.h
        const r0 = DISC.r * cc.w
        const far = Math.max(Math.hypot(cx, cy), Math.hypot(W - cx, cy), Math.hypot(cx, H - cy), Math.hypot(W - cx, H - cy)) + 4
        const r = iscLerp(r0, far, flood)
        disc.style.width = r * 2 + "px"
        disc.style.height = r * 2 + "px"
        place(disc, cx - r, cy - r)
        disc.style.visibility = "visible"
      } else disc.style.visibility = "hidden"
      const oi = iscEaseOut(iscSpan(p, B.outro[0], B.outro[1]))
      outroEl.style.opacity = String(oi)
      outroEl.style.transform = "translate3d(0," + ((1 - oi) * 24).toFixed(1) + "px,0)"
      outroEl.style.visibility = oi > 0 ? "visible" : "hidden"

      // ---- captions type themselves ----
      capRefs.current.forEach((el, i) => {
        const span = typedRefs.current[i]
        if (!el || !span) return
        const [a, b] = B.cap[i]
        let t = iscSpan(p, a, b)
        if (i === 0) t = Math.max(t, iscSpan(intro, 0.55, 1))
        if (i === 2 || i === 3) t = grow >= 1 ? t : 0
        const text = captions[i] || ""
        const n = iscTyped(text.length, t)
        if (span.dataset.n !== String(n)) {
          span.dataset.n = String(n)
          span.textContent = text.slice(0, n)
        }
        const caret = span.nextElementSibling as HTMLElement | null
        if (caret) caret.style.display = t > 0 && t < 1 ? "inline-block" : "none"
        el.style.visibility = t > 0 ? "visible" : "hidden"
      })
      if (chRef.current) {
        const ch = p < B.aOut[1] ? "I" : p < B.cIn[0] ? "II" : "III"
        if (chRef.current.dataset.ch !== ch) { chRef.current.dataset.ch = ch; chRef.current.textContent = "Bölüm " + ch + " / III" }
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [captions, name, images])

  const cap = (i: number) => (
    <p
      key={i}
      ref={(el) => { capRefs.current[i] = el }}
      className="isc-cap"
      style={{ visibility: "hidden" }}
    >
      <span className="isc-sr">{captions[i]}</span>
      <span className="isc-ghost" aria-hidden="true">{captions[i]}</span>
      <span aria-hidden="true">
        <span ref={(el) => { typedRefs.current[i] = el }} />
        <i className="isc-caret" />
      </span>
    </p>
  )

  return (
    <div
      ref={rootRef}
      className={"isc-root" + (className ? " " + className : "")}
      style={{
        height,
        background: PAPER,
        color: INK,
        ["--isc-paper" as string]: PAPER,
        ["--isc-ink" as string]: INK,
        ["--isc-accent" as string]: ACCENT,
        ["--isc-disc" as string]: DISC_COLOR,
        ["--isc-cream" as string]: CREAM,
        ["--isc-serif" as string]: SERIF,
        ["--isc-type" as string]: TYPE,
      }}
    >
      <style>{ISC_CSS}</style>
          <div ref={stageRef} className="isc-stage">
            <div className="isc-grain" />

            {/* Panel I */}
            <div ref={aRef} className="isc-panel" role="img" aria-label={panelLabels[0]}>
              <div className="isc-frame">
                <div className="isc-cam">
                  <img className="isc-img" src={images.walk} alt="" style={{ left: 0, top: 0 }} />
                </div>
                <h2 className="isc-title" aria-label={name}>
                  {Array.from(name).map((c, i) => (
                    <span key={i} className="isc-title-ch" aria-hidden="true" style={{ opacity: 0 }}>{c === " " ? "\u00a0" : c}</span>
                  ))}
                </h2>
              </div>
              <div className="isc-inset" data-isc-hand="" style={{ visibility: "hidden" }}>
                <img className="isc-img" src={images.hand} alt="" style={{ left: 0, top: 0 }} />
              </div>
              {cap(0)}
              {cap(1)}
            </div>

            {/* Panel II (starts life as an inset in panel I) */}
            <div ref={bRef} className="isc-panel" role="img" aria-label={panelLabels[1]} style={{ visibility: "hidden", zIndex: 8 }}>
              <div className="isc-frame">
                <div className="isc-cam">
                  <img className="isc-img" src={images.face} alt="" style={{ left: 0, top: 0 }} />
                </div>
              </div>
              {cap(2)}
              {cap(3)}
            </div>

            {/* Panel III; the glow is its own layer */}
            <div ref={cRef} className="isc-panel" role="img" aria-label={panelLabels[2]} style={{ visibility: "hidden", zIndex: 9 }}>
              <div className="isc-frame">
                <div className="isc-cam">
                  <img className="isc-img" data-isc-steps="" src={images.steps} alt="" style={{ left: 0, top: 0 }} />
                  <img className="isc-img" data-isc-moon="" src={images.moon} alt="" style={{ left: 0, top: 0, mixBlendMode: "screen" }} />
                </div>
              </div>
              <div className="isc-inset" data-isc-boot="" style={{ visibility: "hidden" }}>
                <img className="isc-img" src={images.boot} alt="" style={{ left: 0, top: 0 }} />
              </div>
              {cap(4)}
              {cap(5)}
            </div>

            <div ref={discRef} className="isc-disc" style={{ visibility: "hidden" }} />
            <p ref={outroRef} className="isc-outro" style={{ visibility: "hidden" }}>
              <span className="isc-outro-t">{outro}</span>
              <span className="isc-outro-s">{name} &middot; {tagline}</span>
            </p>

            <div className="isc-nav">
              <span ref={chRef} className="isc-ch">Bölüm I / III</span>
              <a className="isc-cta" href={cta.href}>{cta.label}</a>
            </div>
            <button
              type="button"
              className="isc-toggle"
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? "Hikayeyi oynat" : "Hikayeyi durdur"}
            >
              {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            </button>
          </div>
    </div>
  )
}

export default InkwellScrollComic
