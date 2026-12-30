'use client'

import { useCallback, useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useInView,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

// ── Email obfuscation (Anti-Scraping) ────────────────────────
const EMAIL_PERSONAL = ['ryan070497', 'gmail.com'] as const
const EMAIL_ACADEMIC = ['ryansurya_2529250015', 'mhs.mdp.ac.id'] as const

const EASE = [0.22, 1, 0.36, 1] as const

const ui = {
  en: {
    badge: 'INFORMATICS STUDENT · PALEMBANG',
    headline: 'Building software, leading communities, and decoding data.',
    sub: 'I build web and mobile products, explore data with Python, and help people grow through teaching and community work in Palembang.',
    cta1: 'Selected work',
    cta2: 'A little about me',
    stat2: 'Vice Chair, UKM Programming',
    photoRole: 'Developer · Mentor · Student',
    imgAlt: 'Ryan Surya, Informatics student and software developer',
    enter: 'Enter Portfolio',
    enterHint: 'A portfolio by Ryan Surya',
  },
  id: {
    badge: 'MAHASISWA INFORMATIKA · PALEMBANG',
    headline: 'Membangun perangkat lunak, menggerakkan komunitas, dan mengolah data.',
    sub: 'Saya membangun produk web dan mobile, mengeksplorasi data dengan Python, serta mendampingi orang lain lewat kegiatan belajar dan komunitas di Palembang.',
    cta1: 'Lihat karya',
    cta2: 'Kenali saya',
    stat2: 'Wakil Ketua, UKM Programming',
    photoRole: 'Developer · Mentor · Mahasiswa',
    imgAlt: 'Ryan Surya, mahasiswa Informatika dan pengembang perangkat lunak',
    enter: 'Masuk ke Portofolio',
    enterHint: 'Portofolio Ryan Surya',
  },
}

export default function Hero() {
  const { locale } = useLanguage()
  const reduceMotion = useReducedMotion()
  const prefersReducedMotion = reduceMotion ?? false
  const copy = ui[locale]
  const [imgError, setImgError] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [timeValue, setTimeValue] = useState(0)
  const [isEntered, setIsEntered] = useState(prefersReducedMotion)
  const [isEntering, setIsEntering] = useState(false)
  const [hasExited, setHasExited] = useState(prefersReducedMotion)
  const [timeControlFocused, setTimeControlFocused] = useState(false)
  const [stageSize, setStageSize] = useState({ width: 1440, height: 900 })
  const gateRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const heroInView = useInView(heroRef, { amount: 0.5 })
  const headingRef = useRef<HTMLHeadingElement>(null)
  const shouldFocusHeadingRef = useRef(false)
  const timeProgress = useMotionValue(0)
  const windowOrigin = useMotionValue('50% 50%')

  useEffect(() => {
    setMounted(true)
    const updateStageSize = () => {
      setStageSize({ width: window.innerWidth, height: window.innerHeight })
    }
    updateStageSize()
    window.addEventListener('resize', updateStageSize)
    return () => window.removeEventListener('resize', updateStageSize)
  }, [])

  const enterPortfolio = useCallback(() => {
    if (isEntering || isEntered) return

    const text = gateRef.current?.querySelector<SVGTextElement>('mask text')
    if (!text) throw new Error('Portfolio mask text is unavailable.')
    const secondO = text.getExtentOfChar(5)
    if (secondO.width === 0 || secondO.height === 0) {
      throw new Error('Unable to measure the second O in the portfolio mask.')
    }
    windowOrigin.set(`${secondO.x + secondO.width / 2}px ${secondO.y + secondO.height / 2}px`)

    setIsEntering(true)
    shouldFocusHeadingRef.current = true
  }, [isEntered, isEntering, windowOrigin])

  useEffect(() => {
    if (prefersReducedMotion) setIsEntered(true)
  }, [prefersReducedMotion])

  useEffect(() => {
    if (hasExited) return
    const gate = gateRef.current
    const enterButton = gate?.querySelector<HTMLButtonElement>('[data-enter-portfolio]')
    enterButton?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        enterPortfolio()
        return
      }
      if (event.key !== 'Tab' || !gate) return
      const focusable = Array.from(gate.querySelectorAll<HTMLElement>('button, input:not([disabled]), [href]'))
        .filter((element) => element.getClientRects().length > 0)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [enterPortfolio, hasExited, isEntering])

  useEffect(() => {
    if (heroRef.current) heroRef.current.inert = !hasExited
  }, [hasExited])

  useEffect(() => {
    if (hasExited && isEntered && shouldFocusHeadingRef.current) {
      shouldFocusHeadingRef.current = false
      headingRef.current?.focus()
    }
  }, [hasExited, isEntered])

  useEffect(() => {
    if (hasExited) return
    const dialog = gateRef.current
    if (!dialog) return

    const inerted: Array<{ element: HTMLElement; wasInert: boolean }> = []
    let branch: HTMLElement = dialog
    let parent = branch.parentElement

    while (parent) {
      Array.from(parent.children).forEach((sibling) => {
        if (sibling !== branch && sibling instanceof HTMLElement) {
          inerted.push({ element: sibling, wasInert: sibling.inert })
          sibling.inert = true
        }
      })
      if (parent === document.body) break
      branch = parent
      parent = parent.parentElement
    }

    return () => {
      inerted.forEach(({ element, wasInert }) => {
        element.inert = wasInert
      })
    }
  }, [hasExited])

  const skyBase = useTransform(timeProgress, [0, 50, 100], ['#F6F0E6', '#A4573D', '#111827'])
  const skySurface = useTransform(timeProgress, [0, 50, 100], ['#FBF8F1', '#7A4A45', '#1E293B'])
  const textPrimary = useTransform(timeProgress, [0, 50, 100], ['#27231E', '#FFF7ED', '#F8FAFC'])
  const textSecondary = useTransform(timeProgress, [0, 50, 100], ['#514838', '#FFF0D5', '#CBD5E1'])
  const terracotta = useTransform(timeProgress, [0, 50, 100], ['#A4573D', '#FFF0D5', '#60A5FA'])
  const nightGlow = useTransform(timeProgress, [0, 50, 100], [0, 0.28, 1])
  const rimLight = useTransform(timeProgress, [0, 50, 100], [0, 0.18, 0.9])
  const dayShadow = useTransform(timeProgress, [0, 50, 100], [0.24, 0.12, 0])
  const portraitBorder = useTransform(timeProgress, [0, 50, 100], [
    'rgba(164,87,61,.78)',
    'rgba(253,186,116,.86)',
    'rgba(96,165,250,.96)',
  ])
  const thumbPercent = useMotionTemplate`${timeProgress}%`
  const sliderFill = useTransform(timeProgress, [0, 100], [0, 1])

  const heroBackground = useMotionTemplate`radial-gradient(circle at 72% 34%, rgba(96,165,250,${nightGlow}) 0, rgba(245,158,11,${rimLight}) 13%, transparent 34%), linear-gradient(135deg, ${skyBase}, ${skySurface})`
  const portraitShadow = useMotionTemplate`0 24px 70px rgba(15,23,42,${nightGlow}), 0 10px 38px rgba(164,87,61,${dayShadow}), 0 0 42px rgba(96,165,250,${rimLight}), inset 0 0 0 1px ${portraitBorder}`
  const timePhase = timeValue < 35
    ? (locale === 'en' ? 'Day' : 'Siang')
    : timeValue < 70
      ? (locale === 'en' ? 'Twilight' : 'Senja')
      : (locale === 'en' ? 'Night' : 'Malam')

  const introCards = [
    {
      className: 'absolute left-[4%] top-[12%] w-32 sm:left-[4%] sm:top-[14%] sm:w-48 [@media(max-height:520px)]:hidden',
      label: 'FULL-STACK',
      detail: 'Laravel / Flutter',
      number: '01',
      accent: 'from-orange-100/80 via-cream/60 to-rose-100/80',
      mark: 'bg-terracotta',
      markText: 'text-cream',
    },
    {
      className: 'absolute right-[4%] top-[12%] w-32 sm:right-[4%] sm:top-[14%] sm:w-48 [@media(max-height:520px)]:hidden',
      label: 'DATA',
      detail: 'Python / Kaggle',
      number: '02',
      accent: 'from-sky-100/80 via-cream/60 to-indigo-100/80',
      mark: 'bg-sky-700',
      markText: 'text-cream',
    },
    {
      className: 'absolute bottom-[20%] left-[4%] w-32 sm:w-48 [@media(max-height:520px)]:hidden',
      label: 'COMMUNITY',
      detail: 'UKM Programming',
      number: '03',
      accent: 'from-lime-100/80 via-cream/60 to-emerald-100/80',
      mark: 'bg-olive',
      markText: 'text-cream',
    },
    {
      className: 'absolute bottom-[20%] right-[4%] w-32 sm:w-48 [@media(max-height:520px)]:hidden',
      label: 'SELECTED WORK',
      detail: 'View case studies',
      number: '04',
      accent: 'from-amber-100/80 via-cream/60 to-yellow-100/80',
      mark: 'bg-amber-600',
      markText: 'text-charcoal',
    },
  ] as const

  return (
    <>
      <AnimatePresence
        onExitComplete={() => setHasExited(true)}
      >
        {!isEntered && (
          <motion.div
            ref={gateRef}
            key="portfolio-intro-gate"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-intro-title"
            className="fixed inset-0 z-50 overflow-hidden"
            onClick={enterPortfolio}
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14, ease: EASE }}
          >
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox={`0 0 ${stageSize.width} ${stageSize.height}`}
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <mask id="portfolio-window" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
                  <rect width={stageSize.width} height={stageSize.height} fill="white" />
                  <motion.text
                    x={stageSize.width / 2}
                    y={stageSize.height / 2}
                    dominantBaseline="central"
                    textAnchor="middle"
                    textLength={stageSize.width * 0.88}
                    lengthAdjust="spacingAndGlyphs"
                    className="font-editorial text-[clamp(3.25rem,min(16vw,22vh),16rem)] tracking-[-0.075em]"
                    fill="black"
                    style={{ transformOrigin: windowOrigin, transformBox: 'view-box' }}
                    initial={false}
                    animate={{ scale: isEntering ? 38 : 1 }}
                    transition={{ duration: isEntering ? 0.85 : 0, ease: EASE }}
                    onAnimationComplete={() => {
                      if (isEntering) setIsEntered(true)
                    }}
                  >
                    PORTFOLIO
                  </motion.text>
                </mask>
              </defs>
              <rect
                width={stageSize.width}
                height={stageSize.height}
                fill="#F6F0E6"
                mask="url(#portfolio-window)"
              />
            </svg>

            <h2 id="portfolio-intro-title" className="sr-only">
              PORTFOLIO
            </h2>

            {introCards.map((card, index) => (
              <motion.div
                key={card.label}
                className={`${card.className} rounded-xl border border-white/70 bg-white/55 p-2 shadow-[0_16px_34px_rgba(39,35,30,.14)] backdrop-blur-xl sm:p-3`}
                animate={prefersReducedMotion
                  ? { opacity: 1, scale: 1, x: 0, y: 0 }
                  : isEntering
                  ? {
                    opacity: 0,
                    scale: 1.15,
                    x: index % 2 === 0 ? -24 : 24,
                    y: index < 2 ? -24 : 24,
                  }
                  : {
                    opacity: 1,
                    scale: 1,
                    x: 0,
                    y: [0, index % 2 === 0 ? -5 : 5, 0],
                  }}
                transition={prefersReducedMotion
                  ? { duration: 0 }
                  : isEntering
                  ? { duration: 0.55, ease: EASE }
                  : { duration: 4 + index * 0.35, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className={`rounded-lg bg-gradient-to-br px-2.5 py-2.5 text-charcoal sm:px-4 sm:py-3 ${card.accent}`}>
                  <span className="flex items-center gap-2.5">
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[9px] font-semibold shadow-sm sm:h-8 sm:w-8 ${card.mark} ${card.markText}`}>
                      {card.number}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-espresso sm:text-[9px] sm:tracking-[0.15em]">
                        {card.label}
                      </span>
                      <span className="mt-1 block font-editorial text-xs leading-tight sm:text-base">
                        {card.detail}
                      </span>
                    </span>
                  </span>
                </div>
              </motion.div>
            ))}

            <div className="absolute inset-x-0 top-[calc(50%+clamp(4rem,10vw,9rem))] flex justify-center px-4">
              <button
                type="button"
                data-enter-portfolio
                className="inline-flex min-h-12 items-center gap-3 rounded-full border border-charcoal/15 bg-charcoal px-6 py-3 font-ui text-sm font-semibold text-cream shadow-warm-md transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
              >
                {copy.enter} <span aria-hidden="true">→</span>
              </button>
            </div>

            <p className="sr-only">{copy.enterHint}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isEntered && hasExited && (heroInView || timeControlFocused) && (
          <motion.label
            key="hero-time-dock"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EASE }}
            className="hero-time-dock fixed inset-x-0 bottom-0 z-[50] mx-auto mb-[calc(.75rem+env(safe-area-inset-bottom))] flex max-w-3xl items-end gap-3 rounded-full border px-4 py-3 backdrop-blur-md"
            htmlFor="hero-time-progress"
            style={{ borderColor: '#27231E', backgroundColor: '#F6F0E6' }}
          >
            <SunIcon />
            <div className="relative flex-1 pb-1">
              <span className="mb-2 block text-center font-mono text-[9px] uppercase tracking-[0.14em] text-charcoal">
                {locale === 'en' ? 'Time of day' : 'Waktu hari'} · <span>0–100</span>
              </span>
              <div className="relative h-7">
                <div className="absolute left-3 right-3 top-1/2 h-px -translate-y-1/2 bg-charcoal/40" />
                <motion.div
                  className="absolute left-3 top-1/2 h-px origin-left -translate-y-1/2"
                  style={{ width: 'calc(100% - 24px)', scaleX: sliderFill, backgroundColor: '#A4573D' }}
                  aria-hidden="true"
                />
                <input
                  id="hero-time-progress"
                  className="time-of-day-range absolute inset-0 h-full w-full"
                  type="range"
                  min="0"
                  max="100"
                  value={timeValue}
                  aria-valuetext={`${timePhase}, ${timeValue}%`}
                  onFocus={() => setTimeControlFocused(true)}
                  onBlur={() => setTimeControlFocused(false)}
                  onChange={(event) => {
                    const nextValue = Number(event.currentTarget.value)
                    setTimeValue(nextValue)
                    timeProgress.set(nextValue)
                    document.documentElement.style.setProperty('--hero-time', String(nextValue / 100))
                    window.dispatchEvent(new CustomEvent('hero-time-change', { detail: nextValue }))
                  }}
                />
                <motion.span
                  className="pointer-events-none absolute top-1/2 z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-charcoal shadow-warm-md"
                  style={{ left: thumbPercent, backgroundColor: '#A4573D' }}
                  aria-hidden="true"
                />
              </div>
            </div>
            <MoonIcon />
          </motion.label>
        )}
      </AnimatePresence>

      <section
        ref={heroRef}
        id="hero"
        aria-labelledby="hero-heading"
        aria-hidden={!hasExited}
        className="relative flex min-h-svh flex-col overflow-hidden"
      >
        <motion.div
          aria-hidden="true"
          className="hero-scenery pointer-events-none absolute inset-0 z-0 overflow-hidden"
          style={{
            backgroundColor: skyBase,
            backgroundImage: heroBackground,
          }}
        >
          <motion.div className="hero-sun-warmth absolute" style={{ opacity: useTransform(timeProgress, [0, 55, 100], [0.78, 0.34, 0]) }} />
          <div className="hero-horizon-glow absolute inset-x-0 bottom-[18%] h-[38%]" />
          <div className="hero-ridge hero-ridge-back absolute inset-x-[-5%] bottom-0 h-[34%]" />
          <div className="hero-ridge hero-ridge-mid absolute inset-x-[-8%] bottom-0 h-[27%]" />
          <div className="hero-ridge hero-ridge-front absolute inset-x-[-10%] bottom-0 h-[20%]" />
          <motion.div className="hero-stars absolute inset-0" style={{ opacity: useTransform(timeProgress, [55, 82, 100], [0, 0.55, 1]) }} />
        </motion.div>

        <div className="section-container relative z-10 flex w-full flex-1 items-center py-24">
          <motion.div
            className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16"
            initial={false}
            animate="entered"
            variants={{
              hidden: {},
              entered: {
                transition: {
                  staggerChildren: prefersReducedMotion ? 0 : 0.14,
                  delayChildren: prefersReducedMotion ? 0 : 0.08,
                },
              },
            }}
          >
            <div className="order-1 flex flex-col items-start gap-6">
              <motion.div
                variants={revealVariants(prefersReducedMotion)}
                className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.18em]"
                style={{ color: textSecondary }}
              >
                <motion.span className="h-px w-8" style={{ backgroundColor: terracotta }} aria-hidden="true" />
                {copy.badge}
              </motion.div>

              <motion.h1
                ref={headingRef}
                variants={revealVariants(prefersReducedMotion)}
                id="hero-heading"
                tabIndex={-1}
                className="max-w-3xl text-balance font-editorial text-[3.5rem] font-normal leading-[.98] tracking-[-0.045em] sm:text-6xl lg:text-[5.5rem]"
                style={{ color: textPrimary }}
              >
                {copy.headline}
              </motion.h1>

              <motion.p
                variants={revealVariants(prefersReducedMotion)}
                className="max-w-md font-ui text-base leading-relaxed md:text-lg"
                style={{ color: textSecondary }}
              >
                {copy.sub}
              </motion.p>

              <motion.div variants={revealVariants(prefersReducedMotion)} className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
                <motion.a
                  href="#projects"
                  className="inline-flex items-center gap-3 border-b pb-2 font-ui text-sm font-semibold transition-all duration-200 hover:gap-5"
                  style={{ color: terracotta, borderColor: terracotta }}
                >
                  {copy.cta1}
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
                <motion.a href="#about" className="font-ui text-sm transition-colors" style={{ color: textSecondary }}>
                  {copy.cta2}
                </motion.a>
              </motion.div>

              <motion.div variants={revealVariants(prefersReducedMotion)} className="mt-5 flex items-center gap-2">
                <SocialLink href="https://github.com/kyann333" label="GitHub" icon={<GitHubIcon />} color={textSecondary} />
                <SocialLink href="https://www.kaggle.com/ryansurya" label="Kaggle" icon={<KaggleIcon />} color={textSecondary} />
                <SocialLink href="https://instagram.com/ryannsurya" label="Instagram" icon={<InstagramIcon />} color={textSecondary} />
                {mounted && (
                  <motion.a
                    href={`mailto:${EMAIL_PERSONAL[0]}@${EMAIL_PERSONAL[1]}`}
                    aria-label="Send email"
                    className="p-2.5 transition-colors"
                    style={{ color: textSecondary }}
                  >
                    <MailIcon className="h-4 w-4" />
                  </motion.a>
                )}
              </motion.div>
            </div>

            <div className="order-2 relative flex justify-center lg:justify-end">
              <motion.div variants={revealVariants(prefersReducedMotion)} className="relative w-fit">
                <motion.div
                  className="portrait-ambient pointer-events-none absolute -inset-12 -z-10"
                  style={{ opacity: nightGlow }}
                  aria-hidden="true"
                />
                <motion.div
                  className="absolute -inset-x-5 inset-y-5 -rotate-2 rounded-[1.5rem] border-2"
                  style={{
                    backgroundColor: skySurface,
                    borderColor: portraitBorder,
                    opacity: useTransform(timeProgress, [0, 50, 100], [0.42, 0.62, 0.82]),
                  }}
                  aria-hidden="true"
                />
                <motion.div
                  className="group relative h-[min(48svh,34rem)] aspect-[899/1599] overflow-hidden rounded-[1.25rem] border-2 bg-cream-dark md:h-[min(68svh,43rem)]"
                  style={{ boxShadow: portraitShadow, borderColor: portraitBorder }}
                >
                  {imgError ? (
                    <div className="flex h-full w-full items-center justify-center">
                      <motion.span className="select-none font-editorial text-7xl" style={{ color: textSecondary }}>RS</motion.span>
                    </div>
                  ) : (
                    <Image
                      src="/images/profile-ryan-sitting.jpg"
                      alt={copy.imgAlt}
                      fill
                      sizes="(max-width: 768px) 65vw, 36vw"
                      className="object-contain object-center"
                      priority
                      onError={() => setImgError(true)}
                    />
                  )}
                </motion.div>
                <motion.div className="relative mt-5 flex items-start justify-between gap-5 rounded-lg border border-cream/20 bg-charcoal/95 px-4 py-3 shadow-warm-md">
                  <div>
                    <motion.p className="font-editorial text-xl text-cream">Ryan Surya</motion.p>
                    <motion.p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/80">{copy.photoRole}</motion.p>
                  </div>
                  <motion.p className="max-w-32 text-right font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-cream/80">
                    {copy.stat2}
                  </motion.p>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[18%]"
          style={{ backgroundImage: 'linear-gradient(to bottom, transparent 0%, rgba(246,240,230,.12) 28%, rgba(246,240,230,.72) 68%, #F6F0E6 100%)' }}
        />
      </section>
    </>
  )
}

function revealVariants(reduceMotion: boolean) {
  return {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
    entered: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.65, ease: EASE },
    },
  }
}

function SunIcon() {
  return (
    <svg className="h-5 w-5 shrink-0 text-terracotta" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M19.07 4.93l-2.12 2.12M7.05 16.95l-2.12 2.12" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg className="h-5 w-5 shrink-0 text-charcoal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M20 15.2A8.5 8.5 0 118.8 4a7 7 0 0011.2 11.2z" />
    </svg>
  )
}

function SocialLink({ href, label, icon, color }: { href: string; label: string; icon: React.ReactNode; color: MotionValue<string> }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="p-2.5 rounded-full border border-current/20 hover:border-current/50 hover:bg-cream/10 transition-all"
      style={{ color }}
    >
      <span className="w-4 h-4 block" aria-hidden="true">{icon}</span>
    </motion.a>
  )
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
    </svg>
  )
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z" />
      <path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

function KaggleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.336z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}
