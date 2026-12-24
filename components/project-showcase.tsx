import Image from 'next/image'
import { project } from '@/lib/project'

export function ProjectShowcase() {
  return (
    <section aria-labelledby="showcase-heading" className="flex flex-col gap-6">
      <div className="neon-panel overflow-hidden p-2 md:p-3">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl md:aspect-[16/9]">
          <Image
            src="/images/showcase.png"
            alt="Illustrative scene of home decor pieces and flower arrangements on glowing glass pedestals around a neon ring"
            fill
            sizes="(min-width: 1024px) 1000px, 100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 text-center">
        <h2
          id="showcase-heading"
          className="font-heading text-2xl font-bold uppercase tracking-wide text-balance md:text-3xl"
        >
          Decor articles &amp; flower arrangements
        </h2>
        <p className="max-w-2xl leading-relaxed text-muted-foreground text-pretty">
          {project.whyItMatters}
        </p>
      </div>
    </section>
  )
}
