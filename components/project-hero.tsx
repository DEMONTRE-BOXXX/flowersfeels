import { RingEmblem } from '@/components/ring-emblem'
import { ProjectLink } from '@/components/project-link'
import { project } from '@/lib/project'

export function ProjectHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex flex-col items-center gap-10 pb-4 pt-6 text-center md:gap-12 md:pt-10"
    >
      <h1 id="hero-heading" className="sr-only">
        {project.headline}
      </h1>

      <RingEmblem />

      <div className="flex max-w-xl flex-col items-center gap-5">
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
          {project.whatItIs}
        </p>
        <ProjectLink />
      </div>
    </section>
  )
}
