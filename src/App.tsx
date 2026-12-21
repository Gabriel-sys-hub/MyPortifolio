import { useEffect, useState } from 'react'
import { ArrowUpRight, Award, Github, GraduationCap, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react'
import { certificateGroups, education, experience, projects, skills, t, type Lang } from './data/content'

const EMAIL = 'gabrielfernandessilva.ba@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/gabrielpfernandes'
const GITHUB = 'https://github.com/Gabriel-sys-hub'

function SectionTitle({ id, index, children }: { id: string; index: string; children: string }) {
  return (
    <h2 id={id} className="mb-10 flex items-center gap-4 text-2xl font-bold text-white sm:text-3xl">
      <span className="font-mono text-base text-accent">{index}</span>
      {children}
      <span className="h-px max-w-xs flex-1 bg-white/10" aria-hidden="true" />
    </h2>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() =>
    typeof navigator !== 'undefined' && navigator.language.startsWith('pt') ? 'pt' : 'pt',
  )
  const c = t[lang]

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  return (
    <div className="min-h-screen bg-ink font-sans text-neutral-300 antialiased">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        {c.skip}
      </a>

      <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="font-mono text-sm font-bold text-white" aria-label="Gabriel Pimentel Fernandes">
            gabriel<span className="text-accent">.dev</span>
          </a>
          <nav aria-label="Principal" className="hidden items-center gap-5 text-sm lg:flex">
            <a className="hover:text-accent" href="#ia">{c.nav.ai}</a>
            <a className="hover:text-accent" href="#projetos">{c.nav.projects}</a>
            <a className="hover:text-accent" href="#experiencia">{c.nav.experience}</a>
            <a className="hover:text-accent" href="#formacao">{c.nav.education}</a>
            <a className="hover:text-accent" href="#certificados">{c.nav.certificates}</a>
            <a className="hover:text-accent" href="#skills">{c.nav.skills}</a>
            <a className="hover:text-accent" href="#contato">{c.nav.contact}</a>
          </nav>
          <div className="flex items-center gap-1" role="group" aria-label="Idioma / Language">
            {(['pt', 'en'] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded px-2 py-1 font-mono text-xs uppercase transition ${
                  lang === l ? 'bg-accent font-bold text-ink' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main id="conteudo" className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="py-20 sm:py-28" aria-label="Apresentação">
          <p className="mb-4 flex flex-wrap items-center gap-2 font-mono text-sm text-mint">
            <MapPin size={16} aria-hidden="true" /> {c.heroKicker}
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-6xl">
            {c.heroTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">{c.heroText}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projetos"
              className="rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink"
            >
              {c.heroCtaProjects}
            </a>
            <a
              href="#contato"
              className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-accent hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink"
            >
              {c.heroCtaContact}
            </a>
            <span className="inline-flex items-center gap-2 text-sm text-neutral-400">
              <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
              {c.openTo}
            </span>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2 font-mono text-xs text-neutral-400" aria-label="Stack principal">
            {['React', 'Next.js', 'Angular', 'Flutter', 'Node.js', 'TypeScript', 'Python', 'Postgres', 'SQL Server'].map(
              (s) => (
                <li key={s} className="rounded-full border border-white/10 bg-panel px-3 py-1">{s}</li>
              ),
            )}
          </ul>
        </section>

        {/* IA */}
        <section id="ia" className="scroll-mt-24 py-16" aria-labelledby="ia-title">
          <SectionTitle id="ia-title" index="01.">{c.aiTitle}</SectionTitle>
          <p className="mb-10 max-w-2xl leading-relaxed text-neutral-400">{c.aiText}</p>
          <div className="grid gap-6 sm:grid-cols-3">
            {c.aiCards.map((card) => (
              <article key={card.title} className="rounded-xl border border-white/10 bg-panel p-6">
                <Sparkles className="mb-4 text-accent" size={22} aria-hidden="true" />
                <h3 className="mb-2 font-bold text-white">{card.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-400">{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Projetos */}
        <section id="projetos" className="scroll-mt-24 py-16" aria-labelledby="projetos-title">
          <SectionTitle id="projetos-title" index="02.">{c.projectsTitle}</SectionTitle>
          <div className="grid gap-6">
            {projects.map((p) => (
              <article
                key={p.title}
                className="rounded-xl border border-white/10 bg-panel p-6 transition hover:border-accent/50 sm:p-8"
              >
                <p className="mb-1 font-mono text-xs uppercase tracking-wide text-mint">{p.tag[lang]}</p>
                <h3 className="mb-4 text-xl font-bold text-white">{p.title}</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <p className="text-sm leading-relaxed text-neutral-400">
                    <strong className="text-neutral-200">{c.problem}: </strong>
                    {p.problem[lang]}
                  </p>
                  <p className="text-sm leading-relaxed text-neutral-400">
                    <strong className="text-neutral-200">{c.solution}: </strong>
                    {p.solution[lang]}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <ul className="flex flex-wrap gap-2 font-mono text-xs text-neutral-400" aria-label="Stack">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-full bg-ink px-3 py-1">{s}</li>
                    ))}
                  </ul>
                  <div className="flex gap-4 text-sm font-semibold">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-200 hover:text-accent"
                    >
                      <Github size={16} aria-hidden="true" /> {c.code}
                    </a>
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-neutral-200 hover:text-accent"
                      >
                        {c.live} <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experiência */}
        <section id="experiencia" className="scroll-mt-24 py-16" aria-labelledby="experiencia-title">
          <SectionTitle id="experiencia-title" index="03.">{c.experienceTitle}</SectionTitle>
          <ol className="relative space-y-10 border-l border-white/10 pl-8">
            {experience.map((job) => (
              <li key={job.company} className="relative">
                <span className="absolute -left-[37px] top-1 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
                <p className="font-mono text-xs uppercase tracking-wide text-mint">{job.period[lang]}</p>
                <h3 className="mt-1 text-lg font-bold text-white">
                  {job.role[lang]} · {job.company}
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-400">
                  {job.points[lang].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* Formação */}
        <section id="formacao" className="scroll-mt-24 py-16" aria-labelledby="formacao-title">
          <SectionTitle id="formacao-title" index="04.">{c.educationTitle}</SectionTitle>
          <div className="grid gap-6 sm:grid-cols-3">
            {education.map((item) => (
              <article key={item.institution} className="rounded-xl border border-white/10 bg-panel p-6">
                <GraduationCap className="mb-4 text-accent" size={24} aria-hidden="true" />
                <p className="font-mono text-xs uppercase tracking-wide text-mint">{item.period[lang]}</p>
                <h3 className="mt-2 font-bold leading-snug text-white">{item.degree[lang]}</h3>
                <p className="mt-1 text-sm text-neutral-400">{item.institution}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Certificados */}
        <section id="certificados" className="scroll-mt-24 py-16" aria-labelledby="certificados-title">
          <SectionTitle id="certificados-title" index="05.">{c.certificatesTitle}</SectionTitle>
          <p className="mb-10 max-w-2xl leading-relaxed text-neutral-400">{c.certificatesText}</p>
          <div className="grid gap-6">
            {certificateGroups
              .filter((group) => group.featured)
              .map((group) => (
                <article
                  key={group.issuer}
                  className="rounded-xl border border-accent/50 bg-panel p-6 sm:p-8"
                >
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                      <Award className="text-accent" size={22} aria-hidden="true" />
                      {group.issuer}
                    </h3>
                    <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-bold text-ink">
                      {c.featuredCertificates}
                    </span>
                  </div>
                  <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {group.certificates.map((cert) => (
                      <li key={cert.title} className="flex items-baseline justify-between gap-4 text-sm">
                        <span className="font-medium text-neutral-200">{cert.title}</span>
                        <span className="shrink-0 font-mono text-xs text-mint">{cert.date[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {certificateGroups
                .filter((group) => !group.featured)
                .map((group) => (
                  <article key={group.issuer} className="rounded-xl border border-white/10 bg-panel p-5">
                    <h3 className="mb-3 font-bold text-white">{group.issuer}</h3>
                    <ul className="space-y-2">
                      {group.certificates.map((cert) => (
                        <li key={cert.title} className="flex items-baseline justify-between gap-3 text-sm">
                          <span className="leading-snug text-neutral-400">{cert.title}</span>
                          <span className="shrink-0 font-mono text-xs text-neutral-500">{cert.date[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 py-16" aria-labelledby="skills-title">
          <SectionTitle id="skills-title" index="06.">{c.skillsTitle}</SectionTitle>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group) => (
              <div key={group.group.pt} className="rounded-xl border border-white/10 bg-panel p-6">
                <h3 className="mb-3 font-bold text-white">{group.group[lang]}</h3>
                <ul className="space-y-1 text-sm text-neutral-400">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="scroll-mt-24 py-16" aria-labelledby="contato-title">
          <SectionTitle id="contato-title" index="07.">{c.contactTitle}</SectionTitle>
          <p className="mb-8 max-w-xl leading-relaxed text-neutral-400">{c.contactText}</p>
          <div className="flex flex-wrap gap-4">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-ink transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink"
            >
              <Mail size={18} aria-hidden="true" /> {EMAIL}
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-accent hover:text-accent"
            >
              <Linkedin size={18} aria-hidden="true" /> LinkedIn
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-accent hover:text-accent"
            >
              <Github size={18} aria-hidden="true" /> GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-8">
        <p className="mx-auto max-w-5xl px-6 text-center text-sm text-neutral-500">
          © {new Date().getFullYear()} Gabriel Pimentel Fernandes · {c.footer}
        </p>
      </footer>
    </div>
  )
}
