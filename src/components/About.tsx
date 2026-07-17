import { Reveal } from './Reveal'
import { profile, stats } from '../data'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 sm:py-28">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <div>
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
              About
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Building the whole thing, not just a slice of it.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {profile.intro}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Most of my day is spent on real production software — multi-tenant
              SaaS, client platforms and the tooling around them. I move fast but
              keep diffs small and honest, and I sweat the details in the parts
              users touch.
            </p>
          </Reveal>
        </div>

        <div className="grid content-start gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 + i * 0.08}>
              <div className="rounded-2xl border border-slate-200/70 bg-white/50 p-6 backdrop-blur transition hover:border-brand-400/60 dark:border-white/10 dark:bg-white/5">
                <div className="bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-4xl font-bold text-transparent">
                  {s.value}
                </div>
                <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
