import { project } from '@/lib/project'

export function RingEmblem() {
  return (
    <div className="neon-ring" role="img" aria-label={`${project.name} emblem`}>
      <div className="neon-ring__halo" aria-hidden="true" />
      <div className="neon-ring__metal" aria-hidden="true" />
      <div className="neon-ring__bezel" aria-hidden="true" />
      <div className="neon-ring__core" aria-hidden="true" />
      <div className="neon-ring__board" aria-hidden="true" />
      <div className="neon-ring__arcs" aria-hidden="true" />

      <div className="neon-ring__content">
        <p className="neon-ring__title">{project.name}</p>
        <span className="neon-ring__rule" aria-hidden="true" />
        <p className="neon-ring__sub">by {project.author}</p>
      </div>
    </div>
  )
}
