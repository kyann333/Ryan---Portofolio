'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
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

export default function Experience() {
  const { locale, t } = useLanguage()
  const copy = ui[locale]
  const [activeCategory, setActiveCategory] = useState<ExperienceCategory | 'All'>('All')
  const [activeId, setActiveId] = useState(experiences[0]?.id ?? '')
  const markersRef = useRef(new Map<string, HTMLButtonElement>())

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
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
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
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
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
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            )}
          </aside>

          <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1fr)_8rem] lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-10">
            <div tabIndex={0} className="experience-current sticky top-20 z-10 max-h-[38svh] self-start overflow-y-auto border-y border-charcoal/20 bg-cream/95 py-5 backdrop-blur-sm md:top-28 md:max-h-none md:overflow-visible md:border-0 md:bg-transparent md:py-0 md:backdrop-blur-none">
              <AnimatePresence mode="wait" initial={false}>
                {activeEntry && (
                  <motion.article
                    key={activeEntry.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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

            <nav aria-label={copy.index} className="relative min-w-0">
              <div className="absolute bottom-4 left-[5px] top-4 w-px bg-charcoal/15" aria-hidden="true" />
              {filtered.map((experience, index) => {
                const isActive = experience.id === activeEntry?.id
                return (
                  <button
                    key={experience.id}
                    ref={(marker) => setMarkerRef(experience.id, marker)}
                    type="button"
                    data-timeline-id={experience.id}
                    aria-current={isActive ? 'step' : undefined}
                    onFocus={() => setActiveId(experience.id)}
                    onClick={() => setActiveId(experience.id)}
                    className="experience-marker group relative flex min-h-[24svh] w-full items-center gap-3 border-b border-charcoal/15 py-5 pl-5 text-left sm:min-h-[25svh]"
                  >
                    <span
                      className="absolute left-0 top-1/2 z-[1] h-[11px] w-[11px] -translate-y-1/2 rounded-full border border-espresso/45 bg-cream transition-colors duration-200 group-aria-[current=step]:border-terracotta group-aria-[current=step]:bg-terracotta"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.1em] text-espresso/70">
                        {String(index + 1).padStart(2, '0')} / {experience.period}
                      </span>
                      <span className={`mt-2 block font-editorial text-base leading-tight transition-colors duration-200 sm:text-lg ${
                        isActive ? 'text-terracotta' : 'text-charcoal group-hover:text-terracotta'
                      }`}>
                        {t(experience.role)}
                      </span>
                    </span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
