import { motion } from 'motion/react'
import { ArrowDown, Github, Linkedin, FileDown } from 'lucide-react'
import { profile } from '../data'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden">
      {/* Animated aurora background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-aurora absolute -left-1/4 top-[-10%] size-[42rem] rounded-full bg-brand-500/30 blur-[120px] dark:bg-brand-600/25" />
        <div className="animate-float absolute right-[-10%] top-1/4 size-[34rem] rounded-full bg-accent-500/25 blur-[120px] dark:bg-accent-600/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(255,255,255,0.6))] dark:bg-[radial-gradient(circle_at_center,transparent,rgba(10,10,15,0.7))]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pt-24">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-300/70 bg-white/60 px-4 py-1.5 text-sm text-slate-600 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Available for work
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl"
        >
          {profile.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-accent-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:scale-[1.03] hover:shadow-xl hover:shadow-brand-500/40"
          >
            View my work
            <ArrowDown className="size-4 transition group-hover:translate-y-0.5" />
          </a>
          <a
            href={profile.links.cv}
            download
            className="inline-flex items-center gap-2 rounded-full border border-slate-300/70 bg-white/60 px-6 py-3 text-sm font-semibold text-slate-700 backdrop-blur transition hover:border-brand-400 hover:text-slate-900 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:text-white"
          >
            <FileDown className="size-4" />
            Download CV
          </a>

          <div className="flex items-center gap-1 sm:ml-2">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="grid size-11 place-items-center rounded-full border border-slate-300/70 text-slate-600 transition hover:scale-105 hover:border-brand-400 hover:text-brand-500 dark:border-white/10 dark:text-slate-300"
            >
              <Github className="size-5" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="grid size-11 place-items-center rounded-full border border-slate-300/70 text-slate-600 transition hover:scale-105 hover:border-brand-400 hover:text-brand-500 dark:border-white/10 dark:text-slate-300"
            >
              <Linkedin className="size-5" />
            </a>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-400 dark:text-slate-500"
      >
        <ArrowDown className="size-5 animate-bounce" />
      </a>
    </section>
  )
}
