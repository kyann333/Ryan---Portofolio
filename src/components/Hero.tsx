'use client'

import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

// ── Email obfuscation (Anti-Scraping) ────────────────────────
const EMAIL_PERSONAL = ['ryan070497', 'gmail.com'] as const
const EMAIL_ACADEMIC = ['ryansurya_2529250015', 'mhs.mdp.ac.id'] as const

const EASE = [0.22, 1, 0.36, 1] as const

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
})

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, ease: EASE, delay },
})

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
  },
}

export default function Hero() {
  const { locale } = useLanguage()
  const reduceMotion = useReducedMotion()
  const copy = ui[locale]
  const [imgError, setImgError] = useState(false)
  const [mounted, setMounted] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const timeProgress = useMotionValue(0)

  useEffect(() => { setMounted(true) }, [])

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  })
  const scrollSpring = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.35,
  })

  const zoomScale = useTransform(scrollSpring, [0, 0.58, 0.7], [1, 28, 28])
  const zoomOpacity = useTransform(scrollSpring, [0.48, 0.62, 0.7], [1, 0.35, 0])
  const contentOpacity = useTransform(scrollSpring, [0.38, 0.58, 0.68], [0, 0.72, 1])
  const contentScale = useTransform(scrollSpring, [0.38, 0.68], [0.96, 1])

  const skyBase = useTransform(timeProgress, [0, 50, 100], ['#F6F0E6', '#B96F50', '#111827'])
  const skySurface = useTransform(timeProgress, [0, 50, 100], ['#FBF8F1', '#7A4A45', '#1E293B'])
  const textPrimary = useTransform(timeProgress, [0, 50, 100], ['#27231E', '#FFF7ED', '#F8FAFC'])
  const textSecondary = useTransform(timeProgress, [0, 50, 100], ['#514838', '#FED7AA', '#CBD5E1'])
  const lineColor = useTransform(timeProgress, [0, 50, 100], ['rgba(39,35,30,.2)', 'rgba(255,247,237,.34)', 'rgba(203,213,225,.26)'])
  const terracotta = useTransform(timeProgress, [0, 50, 100], ['#A4573D', '#F59E0B', '#60A5FA'])
  const nightGlow = useTransform(timeProgress, [0, 50, 100], [0, 0.28, 1])
  const rimLight = useTransform(timeProgress, [0, 50, 100], [0, 0.18, 0.9])
  const thumbPercent = useMotionTemplate`${timeProgress}%`
  const sliderFill = useTransform(timeProgress, [0, 100], [0, 1])

  const heroBackground = useMotionTemplate`radial-gradient(circle at 72% 34%, rgba(96,165,250,${nightGlow}) 0, rgba(245,158,11,${rimLight}) 13%, transparent 34%), linear-gradient(135deg, ${skyBase}, ${skySurface})`
  const portraitShadow = useMotionTemplate`0 24px 70px rgba(15,23,42,${nightGlow}), 0 0 42px rgba(96,165,250,${rimLight}), inset 0 0 0 1px rgba(248,250,252,${rimLight})`

  const floatCards = [
    {
      className: 'absolute left-[4%] top-[18%] hidden w-36 lg:block',
      label: 'FULL-STACK',
      detail: 'Laravel / Flutter',
      scrollX: [0, -42, -150],
      scrollY: [0, -80, -220],
    },
    {
      className: 'absolute right-[4%] top-[16%] hidden w-40 lg:block',
      label: 'DATA',
      detail: 'Python / Kaggle',
      scrollX: [0, 42, 150],
      scrollY: [0, -60, -200],
    },
    {
      className: 'absolute left-[3%] bottom-[27%] hidden w-36 md:block',
      label: 'COMMUNITY',
      detail: 'UKM Programming',
      scrollX: [0, -48, -180],
      scrollY: [0, 70, 210],
    },
    {
      className: 'absolute right-[3%] bottom-[29%] hidden w-44 md:block',
      label: 'SELECTED WORK',
      detail: 'View case studies',
      scrollX: [0, 48, 180],
      scrollY: [0, 90, 230],
    },
    {
      className: 'absolute left-[14%] bottom-[8%] hidden w-32 sm:block',
      label: 'BASE',
      detail: 'Palembang, ID',
      scrollX: [0, -26, -110],
      scrollY: [0, 35, 160],
    },
  ] as const

  const card0X = useTransform(scrollSpring, [0, 0.42, 1], [...floatCards[0].scrollX])
  const card0Y = useTransform(scrollSpring, [0, 0.42, 1], [...floatCards[0].scrollY])
  const card1X = useTransform(scrollSpring, [0, 0.42, 1], [...floatCards[1].scrollX])
  const card1Y = useTransform(scrollSpring, [0, 0.42, 1], [...floatCards[1].scrollY])
  const card2X = useTransform(scrollSpring, [0, 0.42, 1], [...floatCards[2].scrollX])
  const card2Y = useTransform(scrollSpring, [0, 0.42, 1], [...floatCards[2].scrollY])
  const card3X = useTransform(scrollSpring, [0, 0.42, 1], [...floatCards[3].scrollX])
  const card3Y = useTransform(scrollSpring, [0, 0.42, 1], [...floatCards[3].scrollY])
  const card4X = useTransform(scrollSpring, [0, 0.42, 1], [...floatCards[4].scrollX])
  const card4Y = useTransform(scrollSpring, [0, 0.42, 1], [...floatCards[4].scrollY])
  const cardTransforms = [
    { x: card0X, y: card0Y },
    { x: card1X, y: card1Y },
    { x: card2X, y: card2Y },
    { x: card3X, y: card3Y },
    { x: card4X, y: card4Y },
  ]

  return (
    <section id="hero" aria-label="Hero — Introduction">
      <div ref={trackRef} className="relative h-[220vh]">
        <motion.div
          className="sticky top-0 h-[100svh] overflow-hidden"
          style={{
            backgroundColor: skyBase,
            backgroundImage: heroBackground,
          }}
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
            style={{
              scale: reduceMotion ? 1 : zoomScale,
              opacity: reduceMotion ? 1 : zoomOpacity,
              transformOrigin: '55.5% 50%',
            }}
          >
            <span className="whitespace-nowrap font-editorial text-[18vw] leading-none tracking-[-0.075em] text-charcoal/90">
              PORTFOLIO
            </span>
          </motion.div>

          {floatCards.map((card, index) => {
            return (
              <motion.div
                key={card.label}
                className={card.className}
                style={{
                  x: reduceMotion ? 0 : cardTransforms[index].x,
                  y: reduceMotion ? 0 : cardTransforms[index].y,
                }}
              >
                <motion.div
                  animate={reduceMotion ? undefined : {
                    y: [0, index % 2 === 0 ? -7 : 7, 0],
                    rotate: [0, index % 2 === 0 ? 0.6 : -0.6, 0],
                  }}
                  transition={{ duration: 3.8 + index * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    borderColor: lineColor,
                    backgroundColor: skySurface,
                    color: textPrimary,
                  }}
                  className="border px-3 py-2.5 shadow-warm-md backdrop-blur-sm"
                >
                  <span className="block font-mono text-[8px] uppercase tracking-[0.16em] opacity-75">{card.label}</span>
                  <span className="mt-1 block font-editorial text-sm leading-tight">{card.detail}</span>
                </motion.div>
              </motion.div>
            )
          })}

          <motion.div
            className="section-container flex h-full w-full items-center"
            style={{
              opacity: reduceMotion ? 1 : contentOpacity,
              scale: reduceMotion ? 1 : contentScale,
            }}
          >
            <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
              <div className="flex flex-col items-start gap-6 order-1">
                <motion.div {...fadeUp(0.05)} className="inline-flex items-center gap-3 text-[10px] font-mono tracking-[0.18em]" style={{ color: textSecondary }}>
                  <motion.span className="w-8 h-px" style={{ backgroundColor: terracotta }} aria-hidden="true" />
                  {copy.badge}
                </motion.div>

                <motion.h1
                  {...fadeUp(0.15)}
                  className="max-w-3xl text-[3.5rem] sm:text-6xl lg:text-[5.5rem] font-editorial font-normal leading-[.98] tracking-[-0.045em] text-balance"
                  style={{ color: textPrimary }}
                >
                  {copy.headline}
                </motion.h1>

                <motion.p {...fadeUp(0.25)} className="max-w-md text-base md:text-lg font-ui leading-relaxed" style={{ color: textSecondary }}>
                  {copy.sub}
                </motion.p>

                <motion.div {...fadeUp(0.35)} className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <motion.a
                    href="#projects"
                    className="inline-flex items-center gap-3 border-b pb-2 text-sm font-ui font-semibold hover:gap-5 transition-all duration-200"
                    style={{ color: terracotta, borderColor: terracotta }}
                  >
                    {copy.cta1}
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                  <motion.a href="#about" className="text-sm font-ui transition-colors" style={{ color: textSecondary }}>
                    {copy.cta2}
                  </motion.a>
                </motion.div>

                <motion.div {...fadeIn(0.45)} className="mt-5 flex items-center gap-2">
                  <SocialLink href="https://github.com/kyann333" label="GitHub" icon={<GitHubIcon />} />
                  <SocialLink href="https://www.kaggle.com/ryansurya" label="Kaggle" icon={<KaggleIcon />} />
                  <SocialLink href="https://instagram.com/ryannsurya" label="Instagram" icon={<InstagramIcon />} />
                  {mounted && (
                    <motion.a
                      href={`mailto:${EMAIL_PERSONAL[0]}@${EMAIL_PERSONAL[1]}`}
                      aria-label="Send email"
                      className="p-2.5 transition-colors"
                      style={{ color: textSecondary }}
                    >
                      <MailIcon className="w-4 h-4" />
                    </motion.a>
                  )}
                </motion.div>
              </div>

              <div className="order-2 relative flex justify-center lg:justify-end">
                <motion.div
                  className="relative w-fit"
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.8, ease: EASE, delay: reduceMotion ? 0 : 0.1 }}
                >
                  <motion.div
                    className="pointer-events-none absolute -inset-10 -z-10 rounded-full blur-3xl"
                    style={{ opacity: nightGlow, backgroundImage: 'radial-gradient(circle, rgba(96,165,250,.62), rgba(245,158,11,.28) 38%, transparent 72%)' }}
                    aria-hidden="true"
                  />
                  <motion.div
                    className="absolute -inset-x-5 inset-y-5 -rotate-2"
                    style={{ backgroundColor: skySurface, opacity: rimLight }}
                    aria-hidden="true"
                  />
                  <motion.div
                    className="group relative h-[min(56svh,34rem)] aspect-[899/1599] bg-cream-dark md:h-[min(72svh,43rem)]"
                    style={{ boxShadow: portraitShadow }}
                  >
                    {imgError ? (
                      <div className="flex h-full w-full items-center justify-center">
                        <motion.span className="font-editorial text-7xl select-none" style={{ color: textSecondary }}>RS</motion.span>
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
                  <motion.div className="relative mt-5 flex items-start justify-between gap-5">
                    <div>
                      <motion.p className="font-editorial text-xl" style={{ color: textPrimary }}>Ryan Surya</motion.p>
                      <motion.p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: textSecondary }}>{copy.photoRole}</motion.p>
                    </div>
                    <motion.p className="max-w-32 text-right font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em]" style={{ color: textSecondary }}>
                      {copy.stat2}
                    </motion.p>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          <div className="absolute bottom-4 left-1/2 z-40 w-[min(44rem,calc(100%-2rem))] -translate-x-1/2">
            <label className="flex items-end gap-3" htmlFor="hero-time-progress">
              <SunIcon />
              <div className="relative flex-1 pb-1">
                <motion.span className="mb-2 block text-center font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: textSecondary }}>
                  {locale === 'en' ? 'Time of day' : 'Waktu hari'} · <span>0–100</span>
                </motion.span>
                <div className="relative h-7">
                  <motion.div className="absolute left-3 right-3 top-1/2 h-px -translate-y-1/2" style={{ backgroundColor: lineColor }} />
                  <motion.div
                    className="absolute left-3 top-1/2 h-px origin-left -translate-y-1/2"
                    style={{ width: 'calc(100% - 24px)', scaleX: sliderFill, backgroundColor: terracotta }}
                    aria-hidden="true"
                  />
                  <input
                    id="hero-time-progress"
                    className="time-of-day-range absolute inset-0 w-full"
                    type="range"
                    min="0"
                    max="100"
                    defaultValue="0"
                    aria-label={locale === 'en' ? 'Time of day from 0 percent day to 100 percent night' : 'Waktu hari dari 0 persen siang hingga 100 persen malam'}
                    aria-valuetext="0%"
                    onChange={(event) => {
                      const nextValue = Number(event.currentTarget.value)
                      timeProgress.set(nextValue)
                      event.currentTarget.setAttribute('aria-valuetext', `${nextValue}%`)
                    }}
                  />
                  <motion.span
                    className="pointer-events-none absolute top-1/2 z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cream shadow-warm-md"
                    style={{ left: thumbPercent, backgroundColor: terracotta }}
                    aria-hidden="true"
                  />
                </div>
              </div>
              <MoonIcon />
            </label>
          </div>
        </motion.div>
      </div>
    </section>
  )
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
    <svg className="h-5 w-5 shrink-0 text-hero-night-glow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M20 15.2A8.5 8.5 0 118.8 4a7 7 0 0011.2 11.2z" />
    </svg>
  )
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="p-2.5 rounded-full border border-espresso/20 text-espresso/70 hover:text-espresso hover:border-espresso/40 hover:bg-espresso/5 transition-all"
    >
      <span className="w-4 h-4 block" aria-hidden="true">{icon}</span>
    </a>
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
