import { Reveal } from './Reveal'
import { skillGroups } from '../data'

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24 sm:py-28">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
          Toolkit
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          The stack I reach for.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.label} delay={0.05 * i}>
            <div className="h-full rounded-2xl border border-slate-200/70 bg-white/50 p-6 backdrop-blur dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {group.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-slate-200/80 bg-white/60 px-3 py-1.5 text-sm text-slate-700 transition hover:border-brand-400/60 hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-brand-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
