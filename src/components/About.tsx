'use client'

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef, useState, type KeyboardEvent } from 'react'
import { useLanguage } from '@/context/LanguageContext'

const EASE = [0.22, 1, 0.36, 1] as const

const fadeUp = (delay = 0, reduceMotion = false) => ({
  initial: reduceMotion ? false : { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: reduceMotion ? 0 : 0.65, ease: EASE, delay: reduceMotion ? 0 : delay },
})

const ui = {
  en: {
    sectionLabel: 'About',
    headline: 'Computer science, built with people in mind.',
    sub: 'I’m Ryan, an Informatics student in Palembang. I build software projects, share what I learn, and enjoy working with a team.',
    techTitle: 'What I build',
    techDesc: 'Laravel and MySQL systems, Flutter apps, and small data projects in Python.',
    humanTitle: 'Core Pillars',
    humanDesc: 'I help lead UKM Programming and teach programming; learning alongside others keeps me curious.',
    education: 'Education',
    umdpDegree: 'S1 Informatics (Bachelor of Computer Science)',
    umdpPeriod: '2025 – Present',
    smaLabel: 'SMA Xaverius 3 Palembang',
    smaGrad: 'Graduated 2025',
    location: 'Palembang, Indonesia',
    hobbiesLabel: 'Away from the screen',
    hobbies: [
      {
        title: 'Listening to Music',
        desc: 'Usually on while I work, and just as good for taking a break.',
        icon: 'music',
      },
      {
        title: 'Good Food & Culinary',
        desc: 'I like finding local places worth going back to.',
        icon: 'food',
      },
      {
        title: 'Hanging Out & Deep Talks',
        desc: 'Catching up, trading ideas, and spending time with friends.',
        icon: 'chat',
      },
    ],
  },
  id: {
    sectionLabel: 'Tentang',
    headline: 'Belajar informatika, tumbuh bersama orang lain.',
    sub: 'Saya Ryan, mahasiswa Informatika di Palembang. Saya membuat proyek perangkat lunak, berbagi yang saya pelajari, dan senang bekerja dalam tim.',
    techTitle: 'Yang saya bangun',
    techDesc: 'Sistem Laravel dan MySQL, aplikasi Flutter, serta proyek data kecil dengan Python.',
    humanTitle: 'Pilar Utama',
    humanDesc: 'Saya membantu memimpin UKM Programming dan mengajar pemrograman. Belajar bersama orang lain membuat saya terus ingin tahu.',
    education: 'Pendidikan',
    umdpDegree: 'S1 Informatika (Sarjana Ilmu Komputer)',
    umdpPeriod: '2025 – Sekarang',
    smaLabel: 'SMA Xaverius 3 Palembang',
    smaGrad: 'Lulus 2025',
    location: 'Palembang, Indonesia',
    hobbiesLabel: 'Di luar layar',
    hobbies: [
      {
        title: 'Mendengarkan Musik',
        desc: 'Menemani saat bekerja maupun saat beristirahat.',
        icon: 'music',
      },
      {
        title: 'Makan & Kuliner',
        desc: 'Senang menemukan tempat makan lokal yang ingin dikunjungi lagi.',
        icon: 'food',
      },
      {
        title: 'Ngobrol Santai',
        desc: 'Bertukar cerita dan ide sambil menghabiskan waktu bersama teman.',
        icon: 'chat',
      },
    ],
  },
}

function CorePillars({ locale }: { locale: 'en' | 'id' }) {
  const [activeLens, setActiveLens] = useState(0)
  const lensRefs = useRef<Array<HTMLButtonElement | null>>([])
  const reduceMotion = useReducedMotion()
  const lenses = {
    en: [
      {
        label: '01 / Build systems',
        title: 'Systems & Engineering',
        principle: 'Good software makes complex work easier to follow.',
        approach: 'I map user flows and data before choosing how to build.',
        example: 'I use Laravel, MySQL, and Flutter to turn practical needs into working products.',
      },
      {
        label: '02 / Read the data',
        title: 'Data-Driven Thinking',
        principle: 'Useful decisions start with asking better questions.',
        approach: 'I explore data, look for patterns, and check what the evidence supports.',
        example: 'I’m building my Python analytics practice through hands-on exploration and Kaggle.',
      },
      {
        label: '03 / Bring people together',
        title: 'People & Community Leadership',
        principle: 'Progress lasts when people can contribute and grow.',
        approach: 'I teach, coordinate, and make responsibilities clear.',
        example: 'At UKM Programming, I help lead the team and coach students through practical projects.',
      },
    ],
    id: [
      {
        label: '01 / Bangun sistem',
        title: 'Sistem & Rekayasa',
        principle: 'Perangkat lunak yang baik membuat pekerjaan rumit lebih mudah dijalankan.',
        approach: 'Saya memetakan alur pengguna dan data sebelum menentukan cara membangunnya.',
        example: 'Saya memakai Laravel, MySQL, dan Flutter untuk mewujudkan kebutuhan menjadi produk.',
      },
      {
        label: '02 / Baca data',
        title: 'Berpikir Berbasis Data',
        principle: 'Keputusan yang berguna dimulai dari pertanyaan yang tepat.',
        approach: 'Saya mengeksplorasi data, mencari pola, dan memeriksa bukti yang tersedia.',
        example: 'Saya mengembangkan analitik Python lewat eksplorasi langsung dan Kaggle.',
      },
      {
        label: '03 / Satukan orang',
        title: 'Kepemimpinan & Komunitas',
        principle: 'Kemajuan bertahan saat setiap orang punya ruang untuk tumbuh.',
        approach: 'Saya mengajar, mengoordinasikan, dan memperjelas tanggung jawab.',
        example: 'Di UKM Programming, saya membantu memimpin tim dan mendampingi proyek mahasiswa.',
      },
    ],
  }[locale]
  const lens = lenses[activeLens]

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % lenses.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + lenses.length) % lenses.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = lenses.length - 1
    else return
    event.preventDefault()
    setActiveLens(nextIndex)
    lensRefs.current[nextIndex]?.focus()
  }

  return (
    <div className="mt-10 border-t border-charcoal/20 pt-6">
      <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-espresso">
        {locale === 'en' ? 'Core Pillars' : 'Pilar Utama'}
      </h3>
      <div role="tablist" aria-label={locale === 'en' ? 'Problem-solving lenses' : 'Sudut pandang pemecahan masalah'} className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {lenses.map((item, index) => (
          <button
            key={item.title}
            ref={(element) => { lensRefs.current[index] = element }}
            type="button"
            role="tab"
            id={`lens-tab-${index}`}
            aria-selected={activeLens === index}
            aria-controls="lens-panel"
            tabIndex={activeLens === index ? 0 : -1}
            onClick={() => setActiveLens(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`min-h-16 border px-3 py-3 text-left transition-[background-color,border-color,transform] duration-200 ${
              activeLens === index
                ? 'border-terracotta bg-terracotta text-cream'
                : 'border-charcoal/20 bg-cream text-charcoal/70 hover:border-olive/60 hover:text-charcoal'
            }`}
          >
            <span className="block font-mono text-[9px] uppercase tracking-[0.1em]">{item.label}</span>
            <span className="mt-1 block font-editorial text-sm leading-tight">{item.title}</span>
          </button>
        ))}
      </div>
      <motion.div
        role="tabpanel"
        id="lens-panel"
        aria-labelledby={`lens-tab-${activeLens}`}
        key={`${locale}-${activeLens}`}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 grid gap-5 border-l-2 border-olive bg-cream-dark/70 p-5 md:grid-cols-3"
      >
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-olive">
            {locale === 'en' ? 'Working principle' : 'Prinsip kerja'}
          </p>
          <p className="mt-2 font-editorial text-lg leading-snug text-charcoal">{lens.principle}</p>
        </div>
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-espresso">
            {locale === 'en' ? 'When a problem appears' : 'Saat masalah muncul'}
          </p>
          <p className="mt-2 font-ui text-xs leading-relaxed text-charcoal/75">{lens.approach}</p>
        </div>
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-terracotta">
            {locale === 'en' ? 'Real application' : 'Penerapan nyata'}
          </p>
          <p className="mt-2 font-ui text-xs leading-relaxed text-charcoal/75">{lens.example}</p>
        </div>
      </motion.div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {lens.title}. {lens.principle} {lens.approach} {lens.example}
      </p>
    </div>
  )
}

export default function About() {
  const { locale } = useLanguage()
  const reduceMotion = useReducedMotion()
  const copy = ui[locale]
  const openingRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: openingRef,
    offset: ['start 78%', 'start 38%'],
  })
  const openingSpring = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.35 })
  const openingOpacity = useTransform(openingSpring, [0, 1], [0.72, 1])
  const openingY = useTransform(openingSpring, [0, 1], [18, 0])

  return (
    <section id="about" className="section-spacing hairline" aria-labelledby="about-heading">
      <div className="section-container">
        <motion.div
          ref={openingRef}
          className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"
          style={{ opacity: reduceMotion ? 1 : openingOpacity, y: reduceMotion ? 0 : openingY }}
        >
          <div>
            <motion.p {...fadeUp(0, reduceMotion ?? false)} className="font-mono text-[10px] text-espresso tracking-[0.18em] uppercase mb-5">
              01 / {copy.sectionLabel}
            </motion.p>
            <motion.h2 {...fadeUp(0.05, reduceMotion ?? false)} id="about-heading" className="max-w-sm text-4xl md:text-5xl font-editorial font-normal leading-[1.05] tracking-[-0.03em]">
              {copy.headline}
            </motion.h2>
          </div>
          <div>
            <motion.p {...fadeUp(0.1, reduceMotion ?? false)} className="max-w-2xl text-lg md:text-xl font-ui leading-relaxed text-charcoal/80">
              {copy.sub}
            </motion.p>
            <motion.div {...fadeUp(0.15, reduceMotion ?? false)} className="mt-8 border-t border-charcoal/25 pt-4">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-navy mb-3">{copy.techTitle}</h3>
              <p className="font-ui text-sm leading-relaxed text-charcoal/70">{copy.techDesc}</p>
            </motion.div>
            <div className="flex flex-wrap gap-2 mt-5">
              {['Laravel', 'PHP', 'MySQL', 'Flutter', 'Dart', 'Python'].map((tag) => (
                <span key={tag} className="tech-pill">{tag}</span>
              ))}
            </div>
            <CorePillars locale={locale} />
          </div>
        </motion.div>

        <div className="hairline mt-16 pt-8 grid md:grid-cols-[.8fr_1.2fr] gap-8">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-espresso">{copy.education}</h3>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
            <div className="border-t border-charcoal/20 pt-3">
              <p className="font-editorial text-lg">Universitas Multi Data Palembang</p>
              <p className="text-xs text-charcoal/65 mt-1">{copy.umdpDegree}</p>
              <p className="font-mono text-[10px] text-navy mt-2">{copy.umdpPeriod} · {copy.location}</p>
            </div>
            <div className="border-t border-charcoal/20 pt-3">
              <p className="font-editorial text-lg">{copy.smaLabel}</p>
              <p className="text-xs text-charcoal/65 mt-1">{copy.smaGrad}</p>
              <p className="font-mono text-[10px] text-espresso mt-2">{copy.location}</p>
            </div>
          </div>
        </div>

        <div className="hairline mt-12 pt-8 grid md:grid-cols-[.8fr_1.2fr] gap-8">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-espresso">{copy.hobbiesLabel}</h3>
          <div className="grid sm:grid-cols-3 gap-x-6 gap-y-5">
            {copy.hobbies.map((h) => (
              <div key={h.icon}>
                <p className="font-editorial text-lg">{h.title}</p>
                <p className="text-xs leading-relaxed text-charcoal/65 mt-1">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}



