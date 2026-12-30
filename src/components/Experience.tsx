'use client'

import { useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { BriefcaseBusiness, UsersRound } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { experiences, experienceCategories } from '@/data/experience'
import type { ExperienceCategory } from '@/types/portfolio'

const ui = {
  en: {
    sectionLabel: 'Experience',
    headline: 'An unfolding story of work, teaching, and leadership.',
    filterLabel: 'Filter experience by category',
  },
  id: {
    sectionLabel: 'Pengalaman',
    headline: 'Perjalanan kerja, mengajar, dan kepemimpinan yang terus tumbuh.',
    filterLabel: 'Saring pengalaman berdasarkan kategori',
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
  const reduceMotion = useReducedMotion() ?? false
  const copy = ui[locale]
  const [activeCategory, setActiveCategory] = useState<ExperienceCategory | 'All'>('All')
  const timelineRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(
    () => (activeCategory === 'All'
      ? experiences
      : experiences.filter((experience) => experience.category === activeCategory)
    ).slice().sort((a, b) => getStartYear(a.period) - getStartYear(b.period)),
    [activeCategory]
  )

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 60%', 'end 80%'],
  })
  const spring = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.35 })
  const pathProgress = useTransform(spring, [0, 1], [0, 1])
  const rowHeight = 420
  const nodeOffset = 180
  const pathHeight = Math.max(filtered.length, 1) * rowHeight
  let curvePath = `M 500 0 C 500 72 260 82 260 ${nodeOffset}`
  filtered.forEach((_, index) => {
    if (index === 0) return
    const previousX = (index - 1) % 2 === 0 ? 260 : 740
    const currentX = index % 2 === 0 ? 260 : 740
    const previousY = (index - 1) * rowHeight + nodeOffset
    const currentY = index * rowHeight + nodeOffset
    curvePath += ` C ${previousX} ${previousY + 120} ${currentX} ${currentY - 120} ${currentX} ${currentY}`
  })
  const lastY = Math.max(filtered.length - 1, 0) * rowHeight + nodeOffset
  const lastX = filtered.length % 2 === 1 ? 260 : 740
  curvePath += ` C ${lastX} ${lastY + 105} 500 ${pathHeight - 60} 500 ${pathHeight}`
  let mobilePath = `M 16 0`
  for (let index = 0; index < Math.max(filtered.length, 1); index += 1) {
    const segmentEnd = Math.min((index + 1) * rowHeight, pathHeight)
    mobilePath += ` C 22 ${index * rowHeight + 90} 10 ${index * rowHeight + 300} 16 ${segmentEnd}`
  }

  return (
    <section id="experience" className="section-spacing hairline" aria-labelledby="experience-heading">
      <div className="section-container">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-espresso">
          04 / {copy.sectionLabel}
        </p>
        <h2 id="experience-heading" className="mb-14 max-w-3xl text-4xl font-normal leading-[1.02] tracking-[-0.03em] md:text-6xl">
          {copy.headline}
        </h2>

        <div
          className="mb-12 flex flex-wrap gap-x-6 gap-y-2 border-b border-charcoal/20"
          role="group"
          aria-label={copy.filterLabel}
        >
          {experienceCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`relative min-h-11 pb-3 font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
                activeCategory === category ? 'text-navy' : 'text-espresso hover:text-charcoal'
              }`}
            >
              {activeCategory === category && (
                <motion.span
                  layoutId="experience-filter-line"
                  className="absolute inset-x-0 bottom-0 h-px bg-navy"
                  transition={{ duration: reduceMotion ? 0 : 0.26 }}
                />
              )}
              {locale === 'en'
                ? category
                : category === 'All'
                  ? 'Semua'
                  : getCategoryLabel(category, locale)}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {locale === 'en'
            ? `${filtered.length} ${filtered.length === 1 ? 'experience' : 'experiences'} shown`
            : `${filtered.length} pengalaman ditampilkan`}
        </p>

        <div ref={timelineRef} className="relative mx-auto max-w-6xl">
          <svg
            className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-full md:block"
            viewBox={`0 0 1000 ${pathHeight}`}
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <filter id="experience-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <path d={curvePath} fill="none" stroke="#27231E" strokeOpacity="0.18" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            <motion.path
              d={curvePath}
              fill="none"
              stroke="#A4573D"
              strokeWidth="4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              filter="url(#experience-glow)"
              style={{ pathLength: reduceMotion ? 1 : pathProgress }}
            />
          </svg>

          <svg
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-8 md:hidden"
            viewBox={`0 0 32 ${pathHeight}`}
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path d={mobilePath} fill="none" stroke="#27231E" strokeOpacity="0.18" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            <motion.path
              d={mobilePath}
              fill="none"
              stroke="#A4573D"
              strokeWidth="4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: reduceMotion ? 1 : pathProgress }}
            />
          </svg>

          <ol className="relative m-0 list-none p-0 pl-12 md:pl-0" style={{ minHeight: pathHeight }}>
            {filtered.map((experience, index) => {
              const isLeft = index % 2 === 0
              const year = getStartYear(experience.period)
              const cardPosition = isLeft
                ? 'md:left-[54%]'
                : 'md:left-[3%]'

              return (
                <motion.li
                  key={experience.id}
                  className="experience-timeline-item relative mb-12 min-h-[320px] md:absolute md:mb-0 md:min-h-[420px] md:w-full"
                  style={{ top: index * rowHeight }}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className={`relative md:absolute md:top-6 md:w-[43%] ${cardPosition}`}>
                    <article className="relative border-y border-charcoal/20 bg-cream py-5 md:rounded-xl md:border md:border-charcoal/15 md:bg-surface-raised md:p-6 md:shadow-warm-md">
                      <p className="mb-3 font-editorial text-3xl font-semibold leading-none tracking-[-0.03em] text-charcoal">
                        <span className="sr-only">{locale === 'en' ? 'Year ' : 'Tahun '}</span>
                        {year}
                      </p>
                      <div className="mb-4 flex items-start justify-between gap-4">
                        <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-espresso">
                          {experience.category === 'Tech & Teaching'
                            ? <BriefcaseBusiness size={13} aria-hidden="true" />
                            : <UsersRound size={13} aria-hidden="true" />}
                          {getCategoryLabel(experience.category, locale)}
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-charcoal">{experience.period}</span>
                      </div>
                      <h3 className="text-xl leading-tight tracking-[-0.02em] text-charcoal md:text-2xl">
                        {t(experience.role)}
                      </h3>
                      <p className="mt-2 font-ui text-xs text-espresso">{experience.organization}</p>
                      <p className="mt-4 font-ui text-sm leading-relaxed text-charcoal/75">{t(experience.description)}</p>
                      {experience.highlights && experience.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-charcoal/15 pt-4">
                          {experience.highlights.map((highlight) => (
                            <li key={highlight.en} className="flex gap-3 font-ui text-xs leading-relaxed text-charcoal/70">
                              <span className="font-mono text-terracotta" aria-hidden="true">—</span>
                              {t(highlight)}
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  </div>

                  <div
                    className={`absolute left-[-2.5rem] top-6 z-10 h-4 w-4 md:top-[172px] ${isLeft ? 'md:left-[calc(26%_-_0.5rem)]' : 'md:left-[calc(74%_-_0.5rem)]'}`}
                    aria-hidden="true"
                  >
                    <motion.span
                      className="absolute inset-0 rounded-full border-2 border-cream bg-terracotta shadow-[0_0_18px_rgba(164,87,61,.8)]"
                      animate={reduceMotion ? undefined : { scale: [1, 1.22, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      aria-hidden="true"
                    />
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
