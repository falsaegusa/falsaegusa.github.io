import { Github, Linkedin, FileDown } from 'lucide-react'
import { Reveal } from './Reveal'
import { profile } from '../data'

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/50 px-6 py-16 text-center backdrop-blur sm:px-16 dark:border-white/10 dark:bg-white/[0.03]">
        <div
          aria-hidden
          className="animate-aurora absolute left-1/2 top-0 -z-10 size-[30rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[100px] dark:bg-accent-600/20"
        />
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s build something worth shipping.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">
            Open to full-stack roles and freelance work. The fastest way to reach
            me is on the platforms below.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-accent-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:scale-[1.03]"
            >
              <Github className="size-4" />
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300/70 bg-white/60 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-400 hover:text-slate-900 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:text-white"
            >
              <Linkedin className="size-4" />
              LinkedIn
            </a>
            <a
              href={profile.links.cv}
              download
              className="inline-flex items-center gap-2 rounded-full border border-slate-300/70 bg-white/60 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-400 hover:text-slate-900 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:text-white"
            >
              <FileDown className="size-4" />
              Download CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
