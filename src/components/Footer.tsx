import { profile } from '../data'

export function Footer() {
  return (
    <footer className="border-t border-slate-200/70 py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-slate-500 sm:flex-row dark:text-slate-400">
        <p>© {profile.name}</p>
        <p>React · TypeScript · Tailwind — crafted on Arch Linux, AI in the loop.</p>
      </div>
    </footer>
  )
}
