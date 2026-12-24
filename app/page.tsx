import { ProjectHero } from '@/components/project-hero'
import { ProjectShowcase } from '@/components/project-showcase'
import { ProjectDetails } from '@/components/project-details'
import { project } from '@/lib/project'

export default function Page() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 neon-grid" />
        <div className="absolute -top-32 left-1/2 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-neon-violet/25 blur-[120px]" />
        <div className="absolute right-[-120px] top-1/3 h-[320px] w-[320px] rounded-full bg-neon-ember/20 blur-[110px]" />
        <div className="absolute bottom-0 left-[-120px] h-[320px] w-[320px] rounded-full bg-neon-cyan/20 blur-[110px]" />
      </div>

      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-5 md:px-8">
        <span className="flex items-center gap-2 font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-foreground md:text-xs">
          <span
            className="size-2.5 rounded-full bg-primary shadow-[0_0_10px_var(--neon-cyan)]"
            aria-hidden="true"
          />
          {project.name}
        </span>
        <span className="text-xs text-muted-foreground md:text-sm">{project.author}</span>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-5 pb-16 pt-4 md:gap-24 md:px-8 md:pb-24">
        <ProjectHero />
        <ProjectShowcase />
        <ProjectDetails />
      </main>

      <footer className="border-t border-border/70">
        <p className="mx-auto w-full max-w-5xl px-5 py-6 text-xs uppercase tracking-[0.2em] text-muted-foreground md:px-8">
          {project.name} — {project.author}
        </p>
      </footer>
    </div>
  )
}
