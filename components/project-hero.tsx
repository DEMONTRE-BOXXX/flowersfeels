import Image from 'next/image'
import { project } from '@/lib/project'
import { ProjectLink } from '@/components/project-link'

export function ProjectHero() {
  return (
    <section
      aria-labelledby="project-title"
      className="grid items-center gap-10 md:grid-cols-2 md:gap-14"
    >
      <div className="flex flex-col items-start gap-6">
        <span className="rounded-full border border-primary px-3 py-1 text-xs font-medium uppercase tracking-widest text-foreground">
          Project
        </span>
        <h1
          id="project-title"
          className="font-heading text-5xl font-bold leading-none tracking-tight text-balance md:text-7xl"
        >
          Page of sales{' '}
          <span className="bg-primary px-2 text-primary-foreground [box-decoration-break:clone]">
            {'& E-Commerce'}
          </span>
        </h1>
        <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
          {project.whatItIs}
        </p>
        <ProjectLink />
      </div>

      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border-2 border-primary">
        <Image
          src="/images/arrangement.png"
          alt="Illustrative image of a pink flower arrangement beside home decor objects"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
