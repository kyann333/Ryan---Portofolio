'use client'

import { useLanguage } from '@/context/LanguageContext'

const ui = {
  en: {
    built: 'Made with Next.js, TypeScript & Tailwind CSS',
    rights: '© 2025 Ryan Surya. All rights reserved.',
    location: 'Palembang, Indonesia',
    nav: ['About', 'Skills', 'Projects', 'Experience'],
    navHrefs: ['#about', '#skills', '#projects', '#experience'],
    social: 'Social & Code',
    tagline: 'Software builder, data explorer, and community mentor.',
    navigation: 'Navigation',
  },
  id: {
    built: 'Dibuat dengan Next.js, TypeScript & Tailwind CSS',
    rights: '© 2025 Ryan Surya. Hak cipta dilindungi.',
    location: 'Palembang, Indonesia',
    nav: ['Tentang', 'Keahlian', 'Proyek', 'Pengalaman'],
    navHrefs: ['#about', '#skills', '#projects', '#experience'],
    social: 'Sosial & Kode',
    tagline: 'Pengembang perangkat lunak, penjelajah data, dan pendamping komunitas.',
    navigation: 'Navigasi',
  },
}

export default function Footer() {
  const { locale } = useLanguage()
  const copy = ui[locale]

  return (
    <footer className="bg-[#302B25] text-cream/75" role="contentinfo">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a
              href="#hero"
              className="inline-flex min-h-6 items-center font-editorial text-2xl font-bold text-cream hover:text-cream/80 transition-colors"
              aria-label={locale === 'en' ? 'RS. Ryan Surya — back to top' : 'RS. Ryan Surya — kembali ke atas'}
            >
              RS<span className="text-espresso-light">.</span>
            </a>
            <p className="mt-2 font-ui text-sm text-cream/75 leading-relaxed max-w-xs">
              {copy.tagline}
            </p>
            <p className="font-mono text-xs text-cream/70 mt-1">{copy.location}</p>
          </div>

          {/* Quick nav */}
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cream/75 mb-3">{copy.navigation}</p>
            <ul className="space-y-2">
              {copy.nav.map((label, i) => (
                <li key={label}>
                  <a
                    href={copy.navHrefs[i]}
                    className="inline-flex min-h-6 items-center font-ui text-sm text-cream/60 hover:text-cream transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cream/75 mb-3">{copy.social}</p>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com/kyann333"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center font-ui text-sm text-cream/60 hover:text-cream transition-colors gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-espresso-light" aria-hidden="true" />
                  GitHub — @kyann333
                </a>
              </li>
              <li>
                <a
                  href="https://www.kaggle.com/ryansurya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center font-ui text-sm text-cream/60 hover:text-cream transition-colors gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-espresso-light" aria-hidden="true" />
                  Kaggle — @ryansurya
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/ryannsurya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-6 items-center font-ui text-sm text-cream/60 hover:text-cream transition-colors gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-espresso-light" aria-hidden="true" />
                  Instagram — @ryannsurya
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="hairline pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-ui text-xs text-cream/70">{copy.rights}</p>
          <p className="font-mono text-xs text-cream/70">{copy.built}</p>
        </div>
      </div>
    </footer>
  )
}
