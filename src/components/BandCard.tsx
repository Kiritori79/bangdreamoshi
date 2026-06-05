import { useEffect, useMemo, useState } from 'react'
import type { Band } from '../types'
import { preloadImage } from '../utils/prepareExport'
import { MemberDropdown } from './MemberDropdown'

interface BandCardProps {
  band: Band
  selectedMemberName: string | null
  onSelectMember: (memberName: string) => void
  screenshotMode: boolean
}

export function BandCard({
  band,
  selectedMemberName,
  onSelectMember,
  screenshotMode,
}: BandCardProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const selectedMember = useMemo(
    () => band.members.find((m) => m.name === selectedMemberName) ?? null,
    [band.members, selectedMemberName],
  )

  const isSelected = selectedMember !== null

  useEffect(() => {
    if (selectedMember) preloadImage(selectedMember.image)
  }, [selectedMember])

  const handleCardClick = () => {
    if (screenshotMode) return
    setDropdownOpen((open) => !open)
  }

  return (
    <article
      className={[
        'band-card',
        isSelected ? 'band-card--selected' : '',
        screenshotMode ? 'band-card--screenshot' : '',
        dropdownOpen ? 'band-card--active' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="button"
        className="band-card__surface"
        onClick={handleCardClick}
        disabled={screenshotMode}
        aria-label={`${band.name}，${isSelected ? `已选择 ${selectedMember!.name}` : '请选择成员'}`}
        aria-expanded={dropdownOpen}
      >
        <div className="band-card__content">
          {selectedMember ? (
            <div className="band-card__member" key={selectedMember.name}>
              <img
                src={selectedMember.image}
                alt={selectedMember.name}
                className="band-card__photo"
                loading="eager"
                decoding="async"
              />
            </div>
          ) : (
            <div className="band-card__placeholder">
              <span className="band-card__placeholder-text">请选择成员</span>
            </div>
          )}
        </div>

        <div className="band-card__footer">
          <span className="band-card__logo">{band.logo}</span>
        </div>
      </button>

      {!screenshotMode && (
        <MemberDropdown
          members={band.members}
          selectedName={selectedMemberName}
          isOpen={dropdownOpen}
          onSelect={onSelectMember}
          onClose={() => setDropdownOpen(false)}
        />
      )}
    </article>
  )
}
