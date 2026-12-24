import { ArrowUpRight } from 'lucide-react'
import { project } from '@/lib/project'

export function ProjectLink() {
  if (!project.link) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-border px-5 py-3 text-sm font-medium text-muted-foreground">
        Link coming soon
      </span>
    )
  }

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_oklch(0.82_0.14_220/0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_36px_oklch(0.82_0.14_220/0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      Visit the project
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  )
}
