'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'
import {
  SiPhp, SiDart, SiPython, SiJavascript,
  SiHtml5, SiCss, SiTailwindcss,
  SiLaravel, SiFlutter,
  SiMysql, SiMariadb, SiKaggle,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { Users, BookOpen, Lightbulb, Camera, Trophy, Gamepad2 } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1] as const

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: EASE, delay },
})

type SkillDef = {
  name: string
  icon: React.ReactNode
  textColor: string
  context: { en: string; id: string }
  category: 'data' | 'lang' | 'web' | 'framework' | 'db' | 'soft'
}

const techSkills: SkillDef[] = [
  {
    name: 'PHP',
    icon: <SiPhp size={22} />,
    textColor: 'text-terracotta',
    context: { en: 'Used in LokalRata and the event app', id: 'Dipakai di LokalRata dan aplikasi acara' },
    category: 'lang',
  },
  {
    name: 'Dart',
    icon: <SiDart size={22} />,
    textColor: 'text-olive',
    context: { en: 'Private Note mobile app', id: 'Aplikasi mobile Private Note' },
    category: 'lang',
  },
  {
    name: 'Python',
    icon: <SiPython size={22} />,
    textColor: 'text-olive',
    context: { en: 'Data exploration on Kaggle', id: 'Eksplorasi data di Kaggle' },
    category: 'lang',
  },
  {
    name: 'Java',
    icon: <FaJava size={22} />,
    textColor: 'text-terracotta',
    context: { en: 'OOP fundamentals', id: 'Dasar pemrograman berorientasi objek' },
    category: 'lang',
  },
  {
    name: 'JavaScript',
    icon: <SiJavascript size={22} />,
    textColor: 'text-terracotta',
    context: { en: 'Web interactivity & logic', id: 'Interaktivitas web & logika' },
    category: 'lang',
  },
  {
    name: 'HTML5',
    icon: <SiHtml5 size={22} />,
    textColor: 'text-terracotta',
    context: { en: 'Semantic markup', id: 'Markup semantik' },
    category: 'web',
  },
  {
    name: 'CSS3',
    icon: <SiCss size={22} />,
    textColor: 'text-olive',
    context: { en: 'Responsive layouts', id: 'Tata letak responsif' },
    category: 'web',
  },
  {
    name: 'Tailwind CSS',
    icon: <SiTailwindcss size={22} />,
    textColor: 'text-olive',
    context: { en: 'Utility-first styling', id: 'Styling utility-first' },
    category: 'web',
  },
  {
    name: 'Laravel',
    icon: <SiLaravel size={22} />,
    textColor: 'text-terracotta',
    context: { en: 'LokalRata marketplace', id: 'Marketplace LokalRata' },
    category: 'framework',
  },
  {
    name: 'Flutter',
    icon: <SiFlutter size={22} />,
    textColor: 'text-olive',
    context: { en: 'Cross-platform mobile UI', id: 'UI mobile lintas platform' },
    category: 'framework',
  },
  {
    name: 'MySQL',
    icon: <SiMysql size={22} />,
    textColor: 'text-olive',
    context: { en: 'Relational data in project work', id: 'Data relasional dalam proyek' },
    category: 'data',
  },
  {
    name: 'MariaDB',
    icon: <SiMariadb size={22} />,
    textColor: 'text-olive',
    context: { en: 'Open-source RDBMS', id: 'RDBMS open-source' },
    category: 'data',
  },
  {
    name: 'Kaggle',
    icon: <SiKaggle size={22} />,
    textColor: 'text-olive',
    context: { en: 'Data exploration & competitions', id: 'Eksplorasi data & kompetisi' },
    category: 'data',
  },
]

type SoftSkillDef = {
  icon: React.ReactNode
  title: { en: string; id: string }
  desc: { en: string; id: string }
  badge: { en: string; id: string }
}

const softSkills: SoftSkillDef[] = [
  {
    icon: <Users size={20} />,
    title: { en: 'Tech Community Leadership', id: 'Kepemimpinan Komunitas IT' },
    desc: {
      en: 'Help lead UKM Programming and coordinate its coaching program',
      id: 'Membantu memimpin UKM Programming dan mengoordinasikan program coaching',
    },
    badge: { en: 'UKM Programming', id: 'UKM Programming' },
  },
  {
    icon: <BookOpen size={20} />,
    title: { en: 'Cross-Age Teaching', id: 'Mengajar Lintas Usia' },
    desc: {
      en: 'Have taught programming at school and through university coaching',
      id: 'Pernah mengajar programming di sekolah dan melalui coaching universitas',
    },
    badge: { en: 'Teaching', id: 'Mengajar' },
  },
  {
    icon: <Gamepad2 size={20} />,
    title: { en: 'Esports & Competitive Coach', id: 'Pelatih Esports & Kompetitif' },
    desc: {
      en: 'Coach players in Tekken 8 and Naruto Ninja Storm',
      id: 'Melatih pemain Tekken 8 dan Naruto Ninja Storm',
    },
    badge: { en: 'Games', id: 'Game' },
  },
  {
    icon: <Lightbulb size={20} />,
    title: { en: 'Analytical Problem Solving', id: 'Problem Solving Analitis' },
    desc: {
      en: 'I work through problems step by step, from debugging code to reviewing a game.',
      id: 'Saya mengurai masalah selangkah demi selangkah, dari debugging kode hingga meninjau permainan.',
    },
    badge: { en: 'Problem solving', id: 'Pemecahan masalah' },
  },
  {
    icon: <Camera size={20} />,
    title: { en: 'Visual Storytelling', id: 'Penceritaan Visual' },
    desc: {
      en: 'Photography and marketing have taught me to pay attention to framing and audience.',
      id: 'Fotografi dan pemasaran melatih saya memperhatikan komposisi dan audiens.',
    },
    badge: { en: 'Photography · Marketing', id: 'Fotografi · Pemasaran' },
  },
  {
    icon: <Trophy size={20} />,
    title: { en: 'Competitive Programming', id: 'Competitive Programming' },
    desc: {
      en: 'Participated in competitive programming at IFEST 6.0',
      id: 'Mengikuti competitive programming di IFEST 6.0',
    },
    badge: { en: 'IFEST 6.0', id: 'IFEST 6.0' },
  },
]

type Category = 'all' | 'data' | 'lang' | 'web' | 'framework' | 'db' | 'soft'

const filters: { key: Category; en: string; id: string }[] = [
  { key: 'all',       en: 'All',         id: 'Semua' },
  { key: 'data',      en: 'Data & AI',   id: 'Data & AI' },
  { key: 'lang',      en: 'Languages',   id: 'Bahasa' },
  { key: 'web',       en: 'Web & Mobile', id: 'Web & Mobile' },
  { key: 'framework', en: 'Frameworks',  id: 'Framework' },
  { key: 'db',        en: 'Databases',   id: 'Basis Data' },
  { key: 'soft',      en: 'People & Leadership', id: 'Komunitas & Kepemimpinan' },
]

const copy = {
  en: { sectionLabel: 'Skills', headline: 'Multidisciplinary Toolkit' },
  id: { sectionLabel: 'Keahlian', headline: 'Perangkat Kerja Lintas Bidang' },
}

export default function Skills() {
  const { locale } = useLanguage()
  const ui = copy[locale]
  const [activeFilter, setActiveFilter] = useState<Category>('all')
  const reduceMotion = useReducedMotion()

  const visibleTech = techSkills.filter(
    (s) => activeFilter === 'all' || s.category === activeFilter
  )
  const showTech = activeFilter === 'all' || activeFilter !== 'soft'
  const showSoft = activeFilter === 'all' || activeFilter === 'soft'

  return (
    <section
      id="skills"
      className="section-spacing hairline"
      aria-labelledby="skills-heading"
    >
      <div className="section-container">
        <motion.p {...fadeUp(0)} className="font-mono text-[10px] text-espresso tracking-[0.18em] uppercase mb-4">
          02 / {ui.sectionLabel}
        </motion.p>
        <motion.h2 {...fadeUp(0.06)} id="skills-heading" className="text-4xl md:text-5xl font-editorial font-normal tracking-[-0.03em] text-charcoal mb-9">
          {ui.headline}
        </motion.h2>

        <motion.div
          {...fadeUp(0.1)}
          className="flex flex-wrap gap-x-6 gap-y-2 mb-8 border-b border-charcoal/20"
          role="group"
          aria-label={locale === 'en' ? 'Filter skills by category' : 'Saring keahlian berdasarkan kategori'}
        >
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setActiveFilter(f.key)}
              aria-pressed={activeFilter === f.key}
              className={`relative pb-3 text-xs font-mono uppercase tracking-[0.08em] transition-colors duration-200 ${
                activeFilter === f.key
                  ? 'text-navy'
                  : 'text-charcoal/55 hover:text-charcoal'
              }`}
            >
          {activeFilter === f.key && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-x-0 bottom-0 h-px bg-navy"
              transition={{ duration: reduceMotion ? 0 : 0.25, ease: EASE }}
                />
              )}
              <span className="relative">{locale === 'en' ? f.en : f.id}</span>
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait" initial={false}>
        <motion.div key={activeFilter} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE }}>
        {showTech && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
            {visibleTech.map((skill, i) => (
              <motion.div key={skill.name} {...fadeUp(i * 0.04)}>
                <div className="border-t border-charcoal/20 py-4 flex items-start gap-4 min-h-[6.5rem]">
                  <div className={`w-6 pt-0.5 ${skill.textColor} shrink-0`} aria-hidden="true">
                    {skill.icon}
                  </div>
                  <div>
                    <p className="font-editorial text-xl text-charcoal leading-tight">{skill.name}</p>
                    <p className="font-ui text-xs text-charcoal/55 leading-snug mt-1.5">
                      {locale === 'en' ? skill.context.en : skill.context.id}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {showSoft && (
          <>
            {activeFilter === 'all' && (
              <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-5 mt-10">
                <h3 className="font-mono text-[10px] font-medium text-espresso tracking-[0.14em] uppercase">
                  {locale === 'en' ? 'Beyond the code' : 'Di luar coding'}
                </h3>
                <div className="flex-1 h-px bg-charcoal/20" />
              </motion.div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
              {softSkills.map((s, i) => (
                <motion.div key={s.title.en} {...fadeUp(i * 0.07)}>
                  <div className="border-t border-charcoal/20 pt-4 flex gap-4 h-full">
                    <div className="w-6 pt-0.5 text-olive shrink-0" aria-hidden="true">
                      {s.icon}
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <p className="font-editorial text-lg text-charcoal leading-tight">
                        {locale === 'en' ? s.title.en : s.title.id}
                      </p>
                      <p className="font-ui text-xs leading-relaxed text-charcoal/65">
                        {locale === 'en' ? s.desc.en : s.desc.id}
                      </p>
                      <span className="self-start mt-2 font-mono text-[9px] uppercase tracking-[0.1em] text-espresso">
                        {locale === 'en' ? s.badge.en : s.badge.id}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
        </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
