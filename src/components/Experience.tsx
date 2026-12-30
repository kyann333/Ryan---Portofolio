'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { BriefcaseBusiness, UsersRound } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { experiences, experienceCategories } from '@/data/experience'
import type { ExperienceCategory } from '@/types/portfolio'

const categoryStyles = {
  navy: 'text-navy',
  espresso: 'text-espresso',
  teal: 'text-olive',
}

const ui = {
  en: {
    sectionLabel: 'Experience',
    headline: 'A working timeline.',
    filterLabel: 'Filter experience by category',
    archive: 'Field notes',
    current: 'In focus',
    entries: 'Entry',
    index: 'Timeline index',
  },
  id: {
    sectionLabel: 'Pengalaman',
    headline: 'Linimasa perjalanan.',
    filterLabel: 'Saring pengalaman berdasarkan kategori',
    archive: 'Catatan lapangan',
    current: 'Sedang dibaca',
    entries: 'Entri',
    index: 'Indeks linimasa',
  },
}

function getStartYear(period: string) {
  return Number(period.match(/\d{4}/)?.[0] ?? 0)
}

function getCategoryLabel(category: ExperienceCategory, locale: 'en' | 'id') {
  if (locale === 'en') return category
  if (category === 'Tech & Teaching') return 'Teknologi & Mengajar'
  if (category === 'Leadership & Events') return 'Kepemimpinan & Acara'
  return 'Bisnis'
}

function createWindingPath(itemCount: number) {
  const count = Math.max(itemCount, 1)
  const points = Array.from({ length: count }, (_, index) => ({
    x: index % 2 === 0 ? 28 : 72,
    y: index * 100 + 50,
  }))
  const first = points[0]
  let path = `M 50 0 C 50 25 ${first.x} 25 ${first.x} ${first.y}`

  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1]
    const current = points[index]
    path += ` C ${previous.x} ${current.y - 25} ${current.x} ${current.y - 25} ${current.x} ${current.y}`
  }

  const last = points[points.length - 1]
  path += ` C ${last.x} ${count * 100 - 25} 50 ${count * 100 - 25} 50 ${count * 100}`
  return path
}

function TimelineMilestone({
  progress,
  threshold,
  active,
  reduceMotion,
  positionClass,
}: {
  progress: MotionValue<number>
  threshold: number
  active: boolean
  reduceMotion: boolean
  positionClass: string
}) {
  const revealStart = Math.max(0, threshold - 0.1)
  const reached = useTransform(progress, [revealStart, threshold], [0.35, 1])

  return (
    <span
      className={`absolute left-2 top-1/2 z-10 h-3 w-3 -translate-y-1/2 md:-translate-x-1/2 ${positionClass}`}
      aria-hidden="true"
    >
      <motion.span
        className="block h-full w-full rounded-full border-2 border-cream bg-espresso shadow-sm"
        style={{
          opacity: reduceMotion ? 1 : reached,
          backgroundColor: active ? '#A4573D' : '#625F46',
          boxShadow: active ? '0 0 12px rgba(164, 87, 61, 0.7)' : undefined,
        }}
        animate={active && !reduceMotion ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={active && !reduceMotion ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
      />
    </span>
  )
}

export default function Experience() {
  const { locale, t } = useLanguage()
  const reduceMotion = useReducedMotion() ?? false
  const copy = ui[locale]
  const [activeCategory, setActiveCategory] = useState<ExperienceCategory | 'All'>('All')
  const [activeId, setActiveId] = useState(experiences[0]?.id ?? '')
  const markersRef = useRef(new Map<string, HTMLButtonElement>())
  const containerRef = useRef<HTMLElement>(null)

  const filtered = useMemo(
    () => (activeCategory === 'All'
      ? experiences
      : experiences.filter((experience) => experience.category === activeCategory)
    ).slice().sort((a, b) => getStartYear(b.period) - getStartYear(a.period)),
    [activeCategory]
  )

  const activeEntry = filtered.find((experience) => experience.id === activeId) ?? filtered[0]
  const activeIndex = Math.max(0, filtered.findIndex((experience) => experience.id === activeEntry?.id))
  const progress = filtered.length ? (activeIndex + 1) / filtered.length : 0
  const roleGroup = activeEntry?.category === 'Tech & Teaching' ? 'tech' : 'community'
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 65%', 'end 75%'],
  })
  const scrollSpring = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.35,
  })
  const pathProgress = useTransform(scrollSpring, [0, 1], [0, 1])
  const pathHeight = Math.max(filtered.length, 1) * 100
  const windingPath = createWindingPath(filtered.length)

  useEffect(() => {
    setActiveId(filtered[0]?.id ?? '')
  }, [filtered])

  useEffect(() => {
    const updateActiveEntry = () => {
      const centerY = window.innerHeight / 2
      const currentMarker = Array.from(markersRef.current.entries())
        .map(([id, marker]) => {
          const bounds = marker.getBoundingClientRect()
          return { id, top: bounds.top, bottom: bounds.bottom, center: bounds.top + bounds.height / 2 }
        })
        .filter((marker) => marker.top <= centerY && marker.bottom >= centerY)
        .sort((a, b) => Math.abs(a.center - centerY) - Math.abs(b.center - centerY))[0]

      if (currentMarker) setActiveId(currentMarker.id)
    }

    let observer: IntersectionObserver | undefined
    const observeMarkers = () => {
      observer?.disconnect()
      const inset = Math.round(window.innerHeight * 0.44)
      observer = new IntersectionObserver(
        () => updateActiveEntry(),
        { rootMargin: `-${inset}px 0px -${inset}px 0px`, threshold: 0 }
      )
      markersRef.current.forEach((marker) => observer?.observe(marker))
    }

    observeMarkers()
    window.addEventListener('resize', observeMarkers)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', observeMarkers)
    }
  }, [filtered])

  const setMarkerRef = (id: string, marker: HTMLButtonElement | null) => {
    if (marker) markersRef.current.set(id, marker)
    else markersRef.current.delete(id)
  }

  return (
    <section id="experience" className="section-spacing hairline" aria-labelledby="experience-heading">
      <div className="section-container">
        <p className="font-mono text-[10px] text-espresso tracking-[0.18em] uppercase mb-4">
          04 / {copy.sectionLabel}
        </p>
        <h2 id="experience-heading" className="max-w-2xl text-4xl md:text-5xl font-editorial font-normal leading-[1.02] tracking-[-0.03em] mb-9">
          {copy.headline}
        </h2>

        <div
          className="flex flex-wrap gap-x-6 gap-y-2 mb-9 border-b border-charcoal/20"
          role="group"
          aria-label={copy.filterLabel}
        >
          {experienceCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`relative pb-3 text-xs font-mono uppercase tracking-[0.08em] transition-colors duration-200 ${
                activeCategory === category ? 'text-navy' : 'text-charcoal/55 hover:text-charcoal'
              }`}
            >
              {activeCategory === category && (
                <motion.span
                  layoutId="experience-filter-pill"
                  className="absolute inset-x-0 bottom-0 h-px bg-navy"
                  transition={{ duration: reduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              <span className="relative">
                {locale === 'en'
                  ? category
                  : category === 'All'
                  ? 'Semua'
                  : getCategoryLabel(category, locale)}
              </span>
            </button>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-[8rem_minmax(0,1fr)] xl:grid-cols-[10rem_minmax(0,1fr)] md:gap-8 xl:gap-12">
          <aside className="hidden self-start md:sticky md:top-28 md:block">
            {activeEntry && (
              <div aria-live="polite" aria-atomic="true">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-espresso">
                  {copy.archive} / {copy.current}
                </p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={getStartYear(activeEntry.period)}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-2 font-editorial text-6xl leading-none tracking-[-0.05em] text-charcoal"
                  >
                    {getStartYear(activeEntry.period)}
                  </motion.p>
                </AnimatePresence>
                <p className="mt-3 font-mono text-[10px] text-espresso/75">{activeEntry.period}</p>
                <div className="mt-6 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-espresso/75">
                  <span>{copy.entries}</span>
                  <span>{String(activeIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}</span>
                </div>
                <div className="mt-2 h-px bg-charcoal/15" role="progressbar" aria-label={copy.index} aria-valuemin={0} aria-valuemax={filtered.length} aria-valuenow={activeIndex + 1}>
                  <motion.div
                    className="h-px origin-left bg-terracotta"
                    initial={false}
                    animate={{ scaleX: progress }}
                    transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            )}
          </aside>

          <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(13rem,0.8fr)] lg:grid-cols-[minmax(0,1fr)_minmax(17rem,0.9fr)] lg:gap-10">
            <div tabIndex={0} className="experience-current sticky top-20 z-10 max-h-[38svh] self-start overflow-y-auto border-y border-charcoal/20 bg-cream/95 py-5 backdrop-blur-sm md:top-28 md:max-h-none md:overflow-visible md:border-0 md:bg-transparent md:py-0 md:backdrop-blur-none">
              <AnimatePresence mode="wait" initial={false}>
                {activeEntry && (
                  <motion.article
                    key={activeEntry.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                    aria-labelledby="experience-active-title"
                    className="min-w-0"
                  >
                    <div className="mb-4 flex items-end justify-between gap-4 md:hidden">
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-espresso">
                          {copy.current} / {String(activeIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                        </p>
                        <p className="mt-1 font-editorial text-4xl leading-none text-charcoal">
                          {getStartYear(activeEntry.period)}
                        </p>
                      </div>
                      <p className="pb-1 text-right font-mono text-[9px] text-espresso/75">
                        {activeEntry.period}
                      </p>
                    </div>
                    <div className={`mb-2 inline-flex w-fit items-center gap-1.5 border border-charcoal/15 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] ${roleGroup === 'tech' ? 'text-navy' : 'text-espresso'}`}>
                      {roleGroup === 'tech' ? <BriefcaseBusiness size={12} aria-hidden="true" /> : <UsersRound size={12} aria-hidden="true" />}
                      {roleGroup === 'tech' ? (locale === 'en' ? 'Tech & Data' : 'Teknologi & Data') : (locale === 'en' ? 'Teaching, Leadership & Community' : 'Mengajar, Kepemimpinan & Komunitas')}
                    </div>
                    <p className={`font-mono text-[9px] uppercase tracking-[0.14em] ${categoryStyles[activeEntry.variant ?? 'espresso']}`}>
                      {getCategoryLabel(activeEntry.category, locale)}
                    </p>
                    <h3 id="experience-active-title" className="mt-2 font-editorial text-2xl leading-tight tracking-[-0.02em] text-charcoal sm:text-3xl">
                      {t(activeEntry.role)}
                    </h3>
                    <p className="mt-1 font-ui text-xs text-espresso/75">{activeEntry.organization}</p>
                    <p className="mt-5 max-w-2xl font-ui text-sm leading-relaxed text-charcoal/75">
                      {t(activeEntry.description)}
                    </p>
                    {activeEntry.highlights && activeEntry.highlights.length > 0 && (
                      <ul className="mt-5 space-y-2 border-t border-charcoal/15 pt-4">
                        {activeEntry.highlights.map((highlight) => (
                          <li key={highlight.en} className="flex gap-3 font-ui text-xs leading-relaxed text-charcoal/75">
                            <span className="font-mono text-terracotta" aria-hidden="true">—</span>
                            {t(highlight)}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.article>
                )}
              </AnimatePresence>
            </div>

            <nav
              ref={containerRef}
              aria-label={copy.index}
              className="relative min-w-0"
            >
              <svg
                className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
                viewBox={`0 0 100 ${pathHeight}`}
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <filter id="experience-winding-glow" x="-50%" y="-10%" width="200%" height="120%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d={windingPath}
                  fill="none"
                  stroke="#27231E"
                  strokeOpacity={0.2}
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                <motion.path
                  d={windingPath}
                  fill="none"
                  stroke="#A4573D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  filter="url(#experience-winding-glow)"
                  style={{ pathLength: reduceMotion ? 1 : pathProgress }}
                />
              </svg>
              <svg
                className="pointer-events-none absolute inset-y-0 left-0 h-full w-6 md:hidden"
                viewBox={`0 0 24 ${pathHeight}`}
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <filter id="experience-mobile-glow" x="-100%" y="-10%" width="300%" height="120%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d={`M 8 0 L 8 ${pathHeight}`}
                  fill="none"
                  stroke="#27231E"
                  strokeOpacity={0.2}
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                <motion.path
                  d={`M 8 0 L 8 ${pathHeight}`}
                  fill="none"
                  stroke="#A4573D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  filter="url(#experience-mobile-glow)"
                  style={{ pathLength: reduceMotion ? 1 : pathProgress }}
                />
              </svg>
              <ol className="relative m-0 list-none p-0">
                {filtered.map((experience, index) => {
                  const isActive = experience.id === activeEntry?.id
                  const milestoneTextPosition = index % 2 === 0
                    ? 'md:col-start-2 md:text-left'
                    : 'md:col-start-1 md:text-right'
                  const milestoneNodePosition = index % 2 === 0
                    ? 'md:left-[28%]'
                    : 'md:left-[72%]'
                  return (
                    <motion.li
                      key={experience.id}
                      className="relative"
                      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : Math.min(index * 0.035, 0.2) }}
                    >
                      <button
                        ref={(marker) => setMarkerRef(experience.id, marker)}
                        type="button"
                        data-timeline-id={experience.id}
                        aria-current={isActive ? 'step' : undefined}
                        onFocus={() => setActiveId(experience.id)}
                        onClick={() => setActiveId(experience.id)}
                        className="experience-marker group relative grid h-[clamp(9rem,24svh,18rem)] w-full grid-cols-2 items-center border-b border-charcoal/15 pl-8 pr-2 text-left md:pl-2"
                      >
                        <span className={`relative z-10 col-span-2 min-w-0 ${milestoneTextPosition} md:col-span-1`}>
                          <span className="block font-mono text-[9px] uppercase tracking-[0.1em] text-espresso/70">
                            {String(index + 1).padStart(2, '0')} / {experience.period}
                          </span>
                          <span className={`mt-2 block font-editorial text-base leading-tight transition-colors duration-200 sm:text-lg ${
                            isActive ? 'text-terracotta' : 'text-charcoal group-hover:text-terracotta'
                          }`}>
                            {t(experience.role)}
                          </span>
                        </span>
                        <TimelineMilestone
                          progress={pathProgress}
                          threshold={(index + 1) / filtered.length}
                          active={isActive}
                          reduceMotion={reduceMotion}
                          positionClass={milestoneNodePosition}
                        />
                      </button>
                    </motion.li>
                  )
                })}
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
