'use client'

import { useState, useEffect, useCallback, useRef, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'
import { projects } from '@/data/projects'
import type { Project, GitHubRepo, Locale } from '@/types/portfolio'

const ui = {
  en: {
    sectionLabel: 'Projects',
    headline: 'A few things I’ve made.',
    viewArch: 'Open case study',
    openPanel: 'Open preview',
    closePanel: 'Close preview',
    preview: 'Project preview',
    viewLabel: 'Project view',
    flowView: 'Journey',
    buildView: 'Build notes',
    close: 'Close',
    features: 'Key Features',
    architecture: 'Architecture Note',
    database: 'Database Schema',
    viewGitHub: 'View on GitHub',
    liveActivity: 'More work, in progress',
    liveDesc: 'Recent repositories by',
    stars: 'stars',
    fetchError: 'Could not load GitHub repos. Check back soon!',
    loading: 'Loading repositories…',
    completed: 'Completed',
    inProgress: 'In progress',
  },
  id: {
    sectionLabel: 'Proyek',
    headline: 'Beberapa hal yang saya bangun.',
    viewArch: 'Buka studi kasus',
    openPanel: 'Buka panel',
    closePanel: 'Tutup panel',
    preview: 'Pratinjau proyek',
    viewLabel: 'Tampilan proyek',
    flowView: 'Alur kerja',
    buildView: 'Catatan implementasi',
    close: 'Tutup',
    features: 'Fitur Utama',
    architecture: 'Catatan Arsitektur',
    database: 'Skema Database',
    viewGitHub: 'Lihat di GitHub',
    liveActivity: 'Eksperimen dan karya lainnya',
    liveDesc: 'Repositori terbaru',
    stars: 'bintang',
    fetchError: 'Repositori GitHub belum dapat dimuat. Silakan coba lagi nanti.',
    loading: 'Memuat repositori…',
    completed: 'Selesai',
    inProgress: 'Dalam proses',
  },
}

const LANG_OVERRIDES: Record<string, string> = {
  privatenote: 'Dart • Flutter',
  lokalrata: 'PHP • Laravel • MySQL',
  event: 'PHP • Laravel • MySQL',
  'event-management': 'PHP • Laravel • MySQL',
}
const SUPPRESS_LANGS = new Set(['C++', 'CMake', 'Batchfile', 'Makefile', 'Shell', 'Objective-C'])

function resolveLanguage(name: string, raw: string | null): string | null {
  const lower = name.toLowerCase()
  for (const [key, override] of Object.entries(LANG_OVERRIDES)) {
    if (lower.includes(key)) return override
  }
  if (raw && SUPPRESS_LANGS.has(raw)) return 'Dart • Flutter'
  return raw
}

export default function Projects() {
  const { locale, t } = useLanguage()
  const reduceMotion = useReducedMotion()
  const copy = ui[locale]
  const [modalProject, setModalProject] = useState<Project | null>(null)
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [reposLoading, setReposLoading] = useState(true)
  const [reposError, setReposError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)

    fetch('https://api.github.com/users/kyann333/repos?sort=updated&per_page=6', {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then(async (res) => {
        clearTimeout(timeout)
        if (!res.ok) throw new Error(`GitHub API ${res.status}`)
        const raw: unknown = await res.json()
        if (!Array.isArray(raw)) throw new Error('Unexpected response shape')
        const validated: GitHubRepo[] = raw
          .filter(
            (r): r is GitHubRepo =>
              typeof r === 'object' &&
              r !== null &&
              typeof (r as GitHubRepo).id === 'number' &&
              typeof (r as GitHubRepo).name === 'string' &&
              typeof (r as GitHubRepo).html_url === 'string'
          )
          .map((r) => ({ ...r, language: resolveLanguage(r.name, r.language) }))
          .slice(0, 4)
        setRepos(validated)
        setReposLoading(false)
      })
      .catch(() => {
        clearTimeout(timeout)
        if (!controller.signal.aborted) {
          setReposError(true)
          setReposLoading(false)
        }
      })

    return () => {
      clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  const closeModal = useCallback(() => setModalProject(null), [])

  const sortedProjects = [...projects].sort((a, b) => a.order - b.order)

  return (
    <section id="projects" className="section-spacing hairline" aria-labelledby="projects-heading">
      <div className="section-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-mono text-[10px] text-espresso tracking-[0.18em] uppercase mb-4">03 / {copy.sectionLabel}</p>
            <h2 id="projects-heading" className="max-w-xl text-4xl md:text-5xl font-editorial font-normal leading-[1.02] tracking-[-0.03em]">
              {copy.headline}
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-espresso/75">Ryan Surya · Kyann</span>
        </div>

        <div className="grid grid-cols-1 items-stretch md:grid-cols-2 gap-5 mb-16">
          {sortedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`${index === 0 ? 'md:col-span-2' : ''}`}
            >
            <ProjectCard
              project={project}
              featured={index === 0}
              locale={locale}
              t={t}
              copy={copy}
              onViewArchitecture={() => setModalProject(project)}
            />
            </motion.div>
          ))}
        </div>

        <div className="hairline pt-10">
          <div className="flex items-end justify-between mb-6 flex-wrap gap-3 border-b border-charcoal/20 pb-4">
            <div>
              <p className="font-mono text-[10px] text-espresso tracking-[0.16em] uppercase mb-2">
                {copy.liveActivity}
              </p>
              <p className="text-xs text-charcoal/60 font-ui">
                {copy.liveDesc}{' '}
                <a
                  href="https://github.com/kyann333"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-navy underline underline-offset-2"
                >
                  @kyann333
                </a>
              </p>
            </div>
            <a
              href="https://github.com/kyann333"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono uppercase tracking-wider text-navy hover:underline"
            >
              {locale === 'en' ? 'View all →' : 'Lihat semua →'}
            </a>
          </div>

          {reposLoading && (
            <div className="text-sm text-charcoal/40 font-ui animate-pulse">{copy.loading}</div>
          )}
          {reposError && (
            <div className="text-sm text-charcoal/40 font-ui">{copy.fetchError}</div>
          )}
          {!reposLoading && !reposError && (
            <div className="grid grid-cols-1 items-stretch sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-4">
              {repos.map((repo) => (
                <RepoCard key={repo.id} repo={repo} starsLabel={copy.stars} />
              ))}
            </div>
          )}
        </div>
      </div>

      {modalProject && (
        <ArchitectureModal
          project={modalProject}
          onClose={closeModal}
          locale={locale}
          t={t}
          copy={copy}
        />
      )}
    </section>
  )
}

function ProjectCard({
  project,
  featured,
  locale,
  t,
  copy,
  onViewArchitecture,
}: {
  project: Project
  featured: boolean
  locale: Locale
  t: (text: { en: string; id: string }) => string
  copy: typeof ui['en']
  onViewArchitecture: () => void
}) {
  return (
    <article className={`project-card card-warm flex h-auto flex-col transition-transform duration-300 hover:-translate-y-1 ${featured ? 'md:grid md:grid-cols-[1.1fr_.9fr]' : ''}`}>
      <ProjectPreview project={project} featured={featured} locale={locale} copy={copy} />
      <div className="p-5 md:p-6 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="font-editorial font-normal text-charcoal text-2xl leading-tight">{project.title}</h3>
          {project.status === 'completed' ? (
            <span className="badge-completed shrink-0">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-olive" aria-hidden="true" />
              {copy.completed}
            </span>
          ) : (
            <span className="badge-inprogress shrink-0">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
              {copy.inProgress}
            </span>
          )}
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-espresso mb-3">{t(project.subtitle)}</p>
        <p className="font-ui text-sm text-charcoal/75 leading-relaxed line-clamp-3">{t(project.description)}</p>

      </div>

      <div className={`px-5 md:px-6 py-3 flex flex-wrap gap-1.5 ${featured ? 'md:col-start-2' : ''}`}>
        {project.techStack.map((tech) => (
          <span key={tech} className="tech-pill">{tech}</span>
        ))}
      </div>

      <div className={`mt-auto p-5 md:px-6 pt-3 flex gap-4 flex-wrap border-t border-charcoal/15 ${featured ? 'md:col-start-2' : ''}`}>
        <button
          onClick={onViewArchitecture}
          className="group inline-flex items-center gap-2 border-b border-navy/40 pb-1 text-xs font-ui font-semibold text-navy transition-colors hover:border-terracotta hover:text-terracotta"
        >
          {copy.viewArch}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </button>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-ui font-medium text-charcoal/55 transition-colors hover:text-navy"
          >
            GitHub ↗
          </a>
        )}
      </div>
    </article>
  )
}

function ProjectPreview({
  project,
  featured,
  locale,
  copy,
}: {
  project: Project
  featured: boolean
  locale: Locale
  copy: typeof ui['en']
}) {
  const reduceMotion = useReducedMotion()
  const [view, setView] = useState<'flow' | 'build'>('flow')
  const [doorOpen, setDoorOpen] = useState(false)
  const visuals: Record<string, { tone: string; flow: Record<Locale, string[]>; note: Record<Locale, string> }> = {
    lokalrata: {
      tone: 'bg-[#DCC9A8]',
      flow: { en: ['Farmer / SME', 'Marketplace', 'Buyer'], id: ['Petani / UMKM', 'Marketplace', 'Pembeli'] },
      note: { en: 'Listings, stock, pricing, and checkout in one marketplace.', id: 'Produk, stok, harga, dan pemesanan dalam satu marketplace.' },
    },
    'event-management': {
      tone: 'bg-[#D8D8C8]',
      flow: { en: ['Register', 'Ticket', 'Check-in'], id: ['Daftar', 'Tiket', 'Check-in'] },
      note: { en: 'One place to run event operations.', id: 'Satu tempat untuk mengelola acara.' },
    },
    'private-note-ai': {
      tone: 'bg-[#DED0C3]',
      flow: { en: ['Local notes', 'AI tools', 'Useful insights'], id: ['Catatan lokal', 'Fitur AI', 'Temuan berguna'] },
      note: { en: 'AI-assisted summaries and search are still in development.', id: 'Ringkasan dan pencarian berbantuan AI masih dikembangkan.' },
    },
  }
  const visual = visuals[project.id]
  const flow = visual?.flow[locale] ?? project.techStack.slice(0, 3)
  const note = visual?.note[locale] ?? project.subtitle[locale]
  const previewId = `project-preview-${project.id}`

  return (
    <div
      className="project-preview"
      onMouseEnter={() => setDoorOpen(true)}
      onMouseLeave={() => setDoorOpen(false)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-4 md:px-7">
        <div role="group" aria-label={copy.viewLabel} className="flex items-center gap-1">
          {(['flow', 'build'] as const).map((nextView) => (
            <button
              key={nextView}
              type="button"
              aria-pressed={view === nextView}
              onClick={() => {
                setView(nextView)
                setDoorOpen(true)
              }}
              className={`project-view-toggle relative isolate ${view === nextView ? 'is-selected' : ''}`}
            >
              {view === nextView && <motion.span layoutId={`project-view-pill-${project.id}`} className="absolute inset-0 -z-10 bg-olive" transition={{ duration: reduceMotion ? 0 : 0.2 }} aria-hidden="true" />}
              <span className="relative z-10">{nextView === 'flow' ? copy.flowView : copy.buildView}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-expanded={doorOpen}
          aria-controls={previewId}
          onClick={() => setDoorOpen((open) => !open)}
          className="font-mono text-[9px] uppercase tracking-[0.12em] text-terracotta underline decoration-terracotta/40 underline-offset-4 transition-colors hover:text-charcoal"
        >
          {doorOpen ? copy.closePanel : copy.openPanel}
        </button>
      </div>

      <div
        id={previewId}
        role="group"
        aria-label={copy.preview}
        aria-hidden={!doorOpen}
        className={`project-door relative isolate mt-3 min-h-44 ${featured ? 'md:min-h-full' : 'h-48'} overflow-hidden ${visual?.tone ?? 'bg-cream-dark'} p-5 md:p-7 ${doorOpen ? 'is-open' : ''}`}
      >
        <div className="project-door__inside">
          <AnimatePresence mode="wait" initial={false}>
            {view === 'flow' ? (
              <motion.div
                key="flow"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-espresso">
                  {locale === 'en' ? 'The flow' : 'Alur kerja'}
                </p>
                <div className="grid grid-cols-3 items-center gap-2">
                  {flow.map((step, index) => (
                    <div key={step} className="min-w-0">
                      <span className="font-mono text-[8px] text-espresso/70">0{index + 1}</span>
                      <p className="mt-1 font-editorial text-sm leading-tight text-charcoal md:text-base">{step}</p>
                    </div>
                  ))}
                </div>
                <p className="font-ui text-[10px] leading-relaxed text-charcoal/70">{note}</p>
              </motion.div>
            ) : (
              <motion.div
                key="build"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between gap-3"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-espresso">
                  {copy.buildView}
                </p>
                <p className="line-clamp-5 font-ui text-xs leading-relaxed text-charcoal/80">
                  {project.architectureNote[locale]}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((technology) => (
                    <span key={technology} className="font-mono text-[8px] uppercase tracking-[0.08em] text-espresso">
                      {technology}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className={`project-door__cover flex flex-col justify-between p-4 md:p-5 ${visual?.tone ?? 'bg-cream-dark'}`} aria-hidden="true">
          <div className="flex items-center justify-between border-b border-charcoal/20 pb-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-charcoal/75">{locale === 'en' ? 'CASE FILE' : 'BERKAS PROYEK'} / {String(project.order).padStart(2, '0')}</span>
            <span className="h-2 w-2 rounded-full border border-espresso/70" />
          </div>
          <div>
            <p className={`${featured ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'} font-editorial leading-tight text-charcoal`}>
              {project.title}
            </p>
            <p className="mt-3 max-w-xs font-mono text-[9px] uppercase tracking-[0.12em] text-espresso">
              {project.subtitle[locale]}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function ArchitectureModal({
  project,
  onClose,
  locale,
  t,
  copy,
}: {
  project: Project
  onClose: () => void
  locale: 'en' | 'id'
  t: (text: { en: string; id: string }) => string
  copy: typeof ui['en']
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const [activeScenario, setActiveScenario] = useState(0)
  const reduceMotion = useReducedMotion()

  const scenarios = {
    lokalrata: {
      en: [
        { label: 'Inventory change', nodes: ['Buyer', 'Laravel', 'MySQL'], problem: 'Cart data could become stale while stock changed.', decision: 'Stock is checked again when the cart and checkout are processed.', tradeoff: 'This adds a server check, but keeps the order and inventory consistent.' },
        { label: 'Marketplace role', nodes: ['User', 'Role gate', 'Buyer / SME'], problem: 'One account needed to serve buyer and farmer/SME flows.', decision: 'A role switcher directs the same account to the appropriate route and dashboard.', tradeoff: 'The role boundary is simpler to operate, with route-level permissions still required.' },
        { label: 'Financing note', nodes: ['Sales log', 'Eligibility', 'Result'], problem: 'A financing indicator needs to stay traceable to marketplace activity.', decision: 'Eligibility is derived from transaction and inventory-log records.', tradeoff: 'The model remains explainable, not a predictive financing guarantee.' },
      ],
      id: [
        { label: 'Perubahan stok', nodes: ['Pembeli', 'Laravel', 'MySQL'], problem: 'Data keranjang dapat usang saat stok berubah.', decision: 'Stok diperiksa ulang saat keranjang dan checkout diproses.', tradeoff: 'Ada pemeriksaan server tambahan, tetapi pesanan dan inventaris tetap konsisten.' },
        { label: 'Peran marketplace', nodes: ['Pengguna', 'Gerbang peran', 'Pembeli / UMKM'], problem: 'Satu akun perlu melayani alur pembeli dan petani/UMKM.', decision: 'Pengganti peran mengarahkan akun ke rute dan dashboard yang sesuai.', tradeoff: 'Batas peran lebih mudah dipakai, dengan izin rute yang tetap diperlukan.' },
        { label: 'Catatan pembiayaan', nodes: ['Log penjualan', 'Kelayakan', 'Hasil'], problem: 'Indikator pembiayaan perlu dapat ditelusuri dari aktivitas marketplace.', decision: 'Kelayakan diturunkan dari catatan transaksi dan inventaris.', tradeoff: 'Model tetap dapat dijelaskan, bukan jaminan keputusan pembiayaan prediktif.' },
      ],
    },
    'event-management': {
      en: [
        { label: 'Registration', nodes: ['Participant', 'Laravel', 'Registration'], problem: 'Registration details and ticket categories had to stay linked.', decision: 'A registration record references one category and event.', tradeoff: 'The schema is straightforward, while changes require category and event validation.' },
        { label: 'Check-in', nodes: ['Ticket', 'Committee', 'Attendance'], problem: 'Ticket verification had to produce a reliable attendance record.', decision: 'Committee staff verify a ticket centrally before attendance is written.', tradeoff: 'One source of truth is maintained, but verification depends on staff connectivity.' },
        { label: 'Division plan', nodes: ['Committee', 'Division', 'Schedule'], problem: 'Schedules and responsibilities need to match committee roles.', decision: 'Divisions own schedules and role-based routes protect operations.', tradeoff: 'Adding a role is explicit and controlled; small route changes can require permissions updates.' },
      ],
      id: [
        { label: 'Registrasi', nodes: ['Peserta', 'Laravel', 'Registrasi'], problem: 'Detail registrasi dan kategori tiket harus tetap terhubung.', decision: 'Rekaman registrasi merujuk satu kategori dan satu acara.', tradeoff: 'Skema mudah dibaca, tetapi perubahan perlu validasi kategori dan acara.' },
        { label: 'Check-in', nodes: ['Tiket', 'Panitia', 'Kehadiran'], problem: 'Verifikasi tiket harus menghasilkan data kehadiran yang dapat dipercaya.', decision: 'Panitia memverifikasi tiket secara terpusat sebelum kehadiran ditulis.', tradeoff: 'Satu sumber data dipertahankan, tetapi verifikasi bergantung pada konektivitas panitia.' },
        { label: 'Rencana divisi', nodes: ['Panitia', 'Divisi', 'Jadwal'], problem: 'Jadwal dan tanggung jawab perlu sesuai dengan peran panitia.', decision: 'Divisi memiliki jadwal dan rute operasi dilindungi peran.', tradeoff: 'Penambahan peran jelas dan terkontrol; perubahan rute kecil dapat memerlukan pembaruan izin.' },
      ],
    },
    'private-note-ai': {
      en: [
        { label: 'Local-first storage', nodes: ['Note UI', 'Local store', 'Cache'], problem: 'Notes must remain usable without an AI service response.', decision: 'Note content and basic organization are stored locally first.', tradeoff: 'Local speed and privacy improve, while sync complexity remains future work.' },
        { label: 'AI summarization', nodes: ['Note', 'AI job', 'Summary'], problem: 'Summaries cannot block the core writing experience.', decision: 'AI summarization is queued separately and cached with the note.', tradeoff: 'Writing stays responsive, while queued results may take time or fail.' },
        { label: 'Context search', nodes: ['Notes', 'Index', 'AI search'], problem: 'Natural-language search needs context beyond exact keywords.', decision: 'A dedicated search index is kept separate from source note storage.', tradeoff: 'Search can become smarter over time, with indexing cost and freshness to manage.' },
      ],
      id: [
        { label: 'Penyimpanan lokal', nodes: ['UI catatan', 'Toko lokal', 'Cache'], problem: 'Catatan harus tetap dapat dipakai saat layanan AI tidak menjawab.', decision: 'Isi catatan dan pengelompokan dasar disimpan lokal terlebih dahulu.', tradeoff: 'Kecepatan dan privasi lokal meningkat, sementara sinkronisasi masih menjadi pekerjaan berikutnya.' },
        { label: 'Ringkasan AI', nodes: ['Catatan', 'Pekerjaan AI', 'Ringkasan'], problem: 'Ringkasan tidak boleh menghambat pengalaman menulis utama.', decision: 'Ringkasan AI diproses terpisah melalui antrean dan disimpan bersama catatan.', tradeoff: 'Menulis tetap responsif, tetapi hasil antrean dapat menunggu atau gagal.' },
        { label: 'Pencarian konteks', nodes: ['Catatan', 'Indeks', 'Pencarian AI'], problem: 'Pencarian bahasa alami membutuhkan konteks di luar kata kunci.', decision: 'Indeks pencarian disimpan terpisah dari penyimpanan catatan sumber.', tradeoff: 'Pencarian dapat berkembang, dengan biaya indeks dan kebaruan yang perlu dijaga.' },
      ],
    },
  } as const
  const scenarioSet = scenarios[project.id as keyof typeof scenarios]?.[locale] ?? scenarios.lokalrata[locale]
  const scenario = scenarioSet[activeScenario] ?? scenarioSet[0]

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    const panel = panelRef.current
    const bodyOverflow = document.body.style.overflow
    closeButtonRef.current?.focus()

    const trapFocus = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Tab' || !panel) return
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', trapFocus)
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = bodyOverflow
      document.removeEventListener('keydown', trapFocus)
      document.removeEventListener('keydown', closeOnEscape)
      previousFocus?.focus()
    }
  }, [onClose])

  const onScenarioKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % scenarioSet.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + scenarioSet.length) % scenarioSet.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = scenarioSet.length - 1
    else return
    event.preventDefault()
    setActiveScenario(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${copy.viewArch}: ${project.title}`}
    >
      <div
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div ref={panelRef} className="relative bg-cream w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col border border-charcoal/25">
        <div className="flex items-start justify-between p-6 pb-4 border-b border-espresso/10">
          <div>
            <h2 className="font-editorial font-bold text-charcoal text-xl">{project.title}</h2>
            <p className="font-ui text-xs text-espresso mt-1">{t(project.subtitle)}</p>
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label={copy.close}
            className="p-2 rounded-lg hover:bg-espresso/10 transition-colors text-charcoal/50 hover:text-charcoal"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 flex flex-col gap-6">
          <div>
            <h3 className="font-ui font-semibold text-sm text-charcoal/50 uppercase tracking-widest mb-3">
              {copy.features}
            </h3>
            <ul className="space-y-2">
              {project.features.map((f, i) => (
                <li key={i} className="flex gap-2 text-sm font-ui text-charcoal/80">
                  <span className="text-navy font-bold shrink-0 mt-0.5">→</span>
                  {t(f)}
                </li>
              ))}
            </ul>
          </div>

          <section aria-labelledby="architecture-simulator-heading" className="border-y border-charcoal/15 py-5">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-espresso">
                  {locale === 'en' ? 'Decision simulator' : 'Simulator keputusan'}
                </p>
                <h3 id="architecture-simulator-heading" className="mt-1 font-editorial text-xl text-charcoal">
                  {copy.architecture}
                </h3>
              </div>
            </div>

            <div role="tablist" aria-label={locale === 'en' ? 'Architecture scenarios' : 'Skenario arsitektur'} className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {scenarioSet.map((item, index) => (
                <button
                  key={item.label}
                  ref={(element) => { tabRefs.current[index] = element }}
                  type="button"
                  role="tab"
                  id={`scenario-tab-${project.id}-${index}`}
                  aria-selected={activeScenario === index}
                  aria-controls={`scenario-panel-${project.id}`}
                  tabIndex={activeScenario === index ? 0 : -1}
                  onClick={() => setActiveScenario(index)}
                  onKeyDown={(event) => onScenarioKeyDown(event, index)}
                  className={`min-h-11 border px-3 py-2 text-left font-ui text-xs leading-snug transition-[background-color,border-color,color,opacity] duration-200 ${
                    activeScenario === index
                      ? 'border-olive bg-olive text-cream'
                      : 'border-charcoal/20 bg-cream text-charcoal/70 hover:border-terracotta/60 hover:text-charcoal'
                  }`}
                >
                  <span className="mr-2 font-mono text-[9px] opacity-75">0{index + 1}</span>
                  {item.label}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id={`scenario-panel-${project.id}`}
              aria-labelledby={`scenario-tab-${project.id}-${activeScenario}`}
              className="mt-4"
            >
              <motion.div
                key={`${project.id}-${activeScenario}`}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4 md:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)]"
              >
                <div aria-label={locale === 'en' ? 'Scenario architecture flow' : 'Alur arsitektur skenario'} className="min-w-0 border border-charcoal/15 bg-cream-dark p-4">
                  <div className="flex items-center gap-2 overflow-hidden">
                    {scenario.nodes.map((node, index) => (
                      <div key={node} className="flex min-w-0 flex-1 items-center gap-2">
                        <div className="min-w-0 flex-1 border-l-2 border-terracotta bg-cream px-2 py-3 transition-[opacity,transform] duration-200 motion-reduce:transition-none">
                          <p className="break-words font-mono text-[9px] leading-snug text-charcoal">{node}</p>
                        </div>
                        {index < scenario.nodes.length - 1 && (
                          <span className="shrink-0 font-mono text-[10px] text-espresso" aria-hidden="true">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <dl className="grid content-start gap-3">
                  <div>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-espresso">{locale === 'en' ? 'Problem / condition' : 'Masalah / Kondisi'}</dt>
                    <dd className="mt-1 font-ui text-xs leading-relaxed text-charcoal/75">{scenario.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-olive">{locale === 'en' ? 'Decision taken' : 'Keputusan teknis'}</dt>
                    <dd className="mt-1 font-ui text-xs leading-relaxed text-charcoal/75">{scenario.decision}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-terracotta">{locale === 'en' ? 'Reason / trade-off' : 'Alasan / Trade-off'}</dt>
                    <dd className="mt-1 font-ui text-xs leading-relaxed text-charcoal/75">{scenario.tradeoff}</dd>
                  </div>
                </dl>
              </motion.div>
            </div>

            <p className="sr-only" aria-live="polite" aria-atomic="true">
              {scenario.label}. {scenario.problem} {scenario.decision} {scenario.tradeoff}
            </p>
          </section>

          {project.databaseTables.length > 0 && (
            <div>
              <h3 className="font-ui font-semibold text-sm text-charcoal/50 uppercase tracking-widest mb-3">
                {copy.database}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.databaseTables.map((tbl) => (
                  <div key={tbl.name} className="bg-cream-dark p-3.5 border-t border-espresso/20">
                    <p className="font-mono text-xs font-bold text-espresso mb-1">{tbl.name}</p>
                    <p className="font-ui text-xs text-charcoal/60 leading-snug">{t(tbl.description)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start text-xs font-ui font-semibold px-4 py-2.5 rounded-xl bg-navy text-cream hover:bg-navy/90 transition-colors"
            >
              {copy.viewGitHub} ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

function RepoCard({ repo, starsLabel }: { repo: GitHubRepo; starsLabel: string }) {
  const updatedDate = new Date(repo.updated_at).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
  })

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-warm h-full min-h-32 p-4 flex flex-col gap-2 transition-transform duration-300 hover:-translate-y-1 hover:shadow-warm-md group"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-navy truncate group-hover:underline">
          {repo.name}
        </span>
        {repo.stargazers_count > 0 && (
          <span className="flex items-center gap-1 text-xs font-mono text-espresso/60 shrink-0">
            ★ {repo.stargazers_count}
          </span>
        )}
      </div>
      {repo.description && (
        <p className="font-ui text-xs text-charcoal/75 leading-snug">
          {repo.description}
        </p>
      )}
      <div className="flex items-center justify-between mt-auto pt-1">
        {repo.language && (
          <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-espresso/8 text-espresso">
            {repo.language}
          </span>
        )}
        <span className="font-mono text-xs text-charcoal/65 ml-auto">{updatedDate}</span>
      </div>
    </a>
  )
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
    </svg>
  )
}

