import type { Band, Selections } from '../types'
import { BandCard } from './BandCard'

interface BandGridProps {
  bands: Band[]
  selections: Selections
  onToggleMember: (bandId: string, memberName: string) => void
  screenshotMode: boolean
}

export function BandGrid({
  bands,
  selections,
  onToggleMember,
  screenshotMode,
}: BandGridProps) {
  return (
    <section className="band-grid" aria-label="BanG Dream 乐队喜好表">
      {bands.map((band) => (
        <BandCard
          key={band.id}
          band={band}
          selectedMemberNames={selections[band.id] ?? []}
          onToggleMember={(memberName) => onToggleMember(band.id, memberName)}
          screenshotMode={screenshotMode}
        />
      ))}
    </section>
  )
}
