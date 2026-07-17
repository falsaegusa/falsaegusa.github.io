import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { projects } from '../data'

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-24 sm:py-28">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
          Selected work
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          Case studies from real production apps.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-4 max-w-2xl text-slate-500 dark:text-slate-400">
          Client and product work is described by role, stack and impact — names
          and private links kept confidential.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={0.05 * i}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white/50 p-7 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-brand-400/60 hover:shadow-xl hover:shadow-brand-500/10 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-brand-500/0 to-accent-500/0 opacity-0 transition group-hover:from-brand-500/5 group-hover:to-accent-500/10 group-hover:opacity-100" />

              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-600 dark:text-brand-300">
                  {p.kind}
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-slate-300 transition group-hover:rotate-45 group-hover:text-brand-500 dark:text-slate-600" />
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{p.blurb}</p>

              <ul className="mt-4 space-y-1.5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-brand-500 to-accent-500" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 pt-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-slate-200/80 px-2.5 py-1 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
