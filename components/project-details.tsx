import { project } from '@/lib/project'
import { ProjectLink } from '@/components/project-link'

const details = [
  { label: 'What it is', content: project.whatItIs },
  { label: 'Why it matters', content: project.whyItMatters },
  { label: 'Who made it', content: project.author },
]

export function ProjectDetails() {
  return (
    <section aria-labelledby="details-title" className="flex flex-col gap-8">
      <h2 id="details-title" className="sr-only">
        Project details
      </h2>
      <dl className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
        {details.map((item) => (
          <div key={item.label} className="flex flex-col gap-3 bg-card p-6 md:p-8">
            <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              {item.label}
            </dt>
            <dd className="font-heading text-2xl font-semibold leading-snug text-card-foreground text-pretty">
              {item.content}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-primary p-6 text-primary-foreground md:flex-row md:items-center md:p-8">
        <p className="font-heading text-2xl font-semibold">Where to see it or read more</p>
        <div className="rounded-full bg-background">
          <ProjectLink />
        </div>
      </div>
    </section>
  )
}
