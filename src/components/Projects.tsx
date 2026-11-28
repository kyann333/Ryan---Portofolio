'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'
import { projects } from '@/data/projects'
import type { Project, GitHubRepo, Locale } from '@/types/portfolio'

const ui = {
  en: {
    sectionLabel: 'Projects',
    headline: 'A few things I’ve made.',
    viewArch: 'Open case study',
    openPanel: 'Open panel',
    closePanel: 'Close panel',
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
    flowView: 'Alur',
    buildView: 'Catatan teknis',
    close: 'Tutup',
    features: 'Fitur Utama',
    architecture: 'Catatan Arsitektur',
    database: 'Skema Database',
    viewGitHub: 'Lihat di GitHub',
    liveActivity: 'Eksperimen dan karya lain',
    liveDesc: 'Repositori terbaru',
    stars: 'bintang',
    fetchError: 'Tidak dapat memuat repositori GitHub. Coba lagi nanti!',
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

  useEffect(() => {
    if (!modalProject) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal() }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [modalProject, closeModal])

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {sortedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`h-full ${index === 0 ? 'md:col-span-2' : ''}`}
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
              View all →
            </a>
          </div>

          {reposLoading && (
            <div className="text-sm text-charcoal/40 font-ui animate-pulse">{copy.loading}</div>
          )}
          {reposError && (
            <div className="text-sm text-charcoal/40 font-ui">{copy.fetchError}</div>
          )}
          {!reposLoading && !reposError && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
    <article className={`project-card card-warm flex flex-col h-full ${featured ? 'md:grid md:grid-cols-[1.1fr_.9fr]' : ''}`}>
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
          className="group inline-flex items-center gap-2 text-xs font-ui font-semibold text-navy hover:text-charcoal transition-colors"
        >
          {copy.viewArch}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </button>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-ui font-semibold text-charcoal/65 hover:text-navy transition-colors"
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
  const [view, setView] = useState<'flow' | 'build'>('flow')
  const [doorOpen, setDoorOpen] = useState(false)
  const visuals: Record<string, { tone: string; flow: Record<Locale, string[]>; note: Record<Locale, string> }> = {
    lokalrata: {
      tone: 'bg-[#DCC9A8]',
      flow: { en: ['Local produce', 'Price compare', 'Order'], id: ['Hasil tani', 'Banding harga', 'Pesanan'] },
      note: { en: 'A shorter route from farm to buyer.', id: 'Jalur lebih dekat dari petani ke pembeli.' },
    },
    'event-management': {
      tone: 'bg-[#D8D8C8]',
      flow: { en: ['Register', 'Ticket', 'Check-in'], id: ['Daftar', 'Tiket', 'Check-in'] },
      note: { en: 'One place to run event operations.', id: 'Satu tempat untuk mengelola acara.' },
    },
    'private-note-ai': {
      tone: 'bg-[#DED0C3]',
      flow: { en: ['Write', 'Summarize', 'Find'], id: ['Tulis', 'Ringkas', 'Temukan'] },
      note: { en: 'Notes stay local; AI features are in progress.', id: 'Catatan tersimpan lokal; fitur AI masih dikembangkan.' },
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
              className={`project-view-toggle ${view === nextView ? 'is-selected' : ''}`}
            >
              {nextView === 'flow' ? copy.flowView : copy.buildView}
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
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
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
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between gap-3"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-espresso">
                  {locale === 'en' ? 'Build notes' : 'Catatan teknis'}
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
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-charcoal/75">CASE FILE / {String(project.order).padStart(2, '0')}</span>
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

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    const panel = panelRef.current
    const bodyOverflow = document.body.style.overflow
    closeButtonRef.current?.focus()

    const trapFocus = (event: KeyboardEvent) => {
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
    return () => {
      document.body.style.overflow = bodyOverflow
      document.removeEventListener('keydown', trapFocus)
      previousFocus?.focus()
    }
  }, [])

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

          <div className="bg-navy/5 p-4 border-l-2 border-navy/50">
            <h3 className="font-ui font-semibold text-sm text-navy uppercase tracking-widest mb-2">
              {copy.architecture}
            </h3>
            <p className="font-ui text-sm text-charcoal/70 leading-relaxed">{t(project.architectureNote)}</p>
          </div>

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
      className="card-warm p-4 flex flex-col gap-2 hover:shadow-warm-md transition-shadow group"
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
        <p className="font-ui text-xs text-charcoal/55 leading-snug line-clamp-2">
          {repo.description}
        </p>
      )}
      <div className="flex items-center justify-between mt-auto pt-1">
        {repo.language && (
          <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-espresso/8 text-espresso/80">
            {repo.language}
          </span>
        )}
        <span className="font-mono text-xs text-charcoal/35 ml-auto">{updatedDate}</span>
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
