'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

const EASE = [0.22, 1, 0.36, 1] as const

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: EASE, delay },
})

const ui = {
  en: {
    sectionLabel: 'About',
    headline: 'Computer science, built with people in mind.',
    sub: 'I’m Ryan, an Informatics student in Palembang. I build software projects, share what I learn, and enjoy working with a team.',
    techTitle: 'What I build',
    techDesc: 'Laravel and MySQL systems, Flutter apps, and small data projects in Python.',
    humanTitle: 'How I work',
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
    humanTitle: 'Cara saya bekerja',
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

export default function About() {
  const { locale } = useLanguage()
  const copy = ui[locale]

  return (
    <section id="about" className="section-spacing hairline" aria-labelledby="about-heading">
      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <motion.p {...fadeUp(0)} className="font-mono text-[10px] text-espresso tracking-[0.18em] uppercase mb-5">
              01 / {copy.sectionLabel}
            </motion.p>
            <motion.h2 {...fadeUp(0.05)} id="about-heading" className="max-w-sm text-4xl md:text-5xl font-editorial font-normal leading-[1.05] tracking-[-0.03em]">
              {copy.headline}
            </motion.h2>
          </div>
          <div>
            <motion.p {...fadeUp(0.1)} className="max-w-2xl text-lg md:text-xl font-ui leading-relaxed text-charcoal/80">
              {copy.sub}
            </motion.p>
            <div className="grid sm:grid-cols-2 gap-8 mt-10">
              {[copy.techTitle, copy.humanTitle].map((title, i) => (
                <motion.div key={title} {...fadeUp(0.15 + i * 0.08)} className="border-t border-charcoal/25 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-navy mb-3">{title}</p>
                  <p className="font-ui text-sm leading-relaxed text-charcoal/70">{i === 0 ? copy.techDesc : copy.humanDesc}</p>
                </motion.div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-7">
              {['Laravel', 'PHP', 'MySQL', 'Flutter', 'Dart', 'Python'].map((tag) => (
                <span key={tag} className="tech-pill">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="hairline mt-16 pt-8 grid md:grid-cols-[.8fr_1.2fr] gap-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-espresso">{copy.education}</p>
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
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-espresso">{copy.hobbiesLabel}</p>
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
