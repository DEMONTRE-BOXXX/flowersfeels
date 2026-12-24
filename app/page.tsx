import { ProjectHero } from '@/components/project-hero'
import { ProjectDetails } from '@/components/project-details'
import { project } from '@/lib/project'

export default function Page() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <span className="font-heading text-lg font-bold">{project.name}</span>
        <span className="text-sm text-muted-foreground">by {project.author}</span>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-6 pb-16 pt-6 md:gap-24 md:pt-12">
        <ProjectHero />
        <ProjectDetails />
      </main>

      <footer className="border-t border-border">
        <p className="mx-auto w-full max-w-6xl px-6 py-6 text-sm text-muted-foreground">
          {project.name} — made by {project.author}
        </p>
      </footer>
    </div>
  )
}
