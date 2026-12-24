import { project } from '@/lib/project'

const details = [
  {
    label: 'What it is',
    content: project.whatItIs,
    glow: 'var(--neon-cyan)',
  },
  {
    label: 'Why it matters',
    content: project.whyItMatters,
    glow: 'var(--neon-ember)',
  },
  {
    label: 'Who made it',
    content: project.author,
    glow: 'var(--neon-violet)',
  },
]

export function ProjectDetails() {
  return (
    <section aria-labelledby="details-heading" className="flex flex-col gap-6">
      <h2
        id="details-heading"
        className="font-heading text-center text-xs font-bold uppercase tracking-[0.35em] text-muted-foreground"
      >
        Project details
      </h2>

      <dl className="grid gap-4 md:grid-cols-3">
        {details.map((item) => (
          <div
            key={item.label}
            className="neon-panel flex flex-col gap-3 p-6 md:p-7"
            style={{ '--panel-glow': item.glow } as React.CSSProperties}
          >
            <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: item.glow, boxShadow: `0 0 12px ${item.glow}` }}
                aria-hidden="true"
              />
              {item.label}
            </dt>
            <dd className="font-heading text-lg font-bold leading-snug text-card-foreground text-pretty md:text-xl">
              {item.content}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
