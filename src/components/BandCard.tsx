import { useEffect, useMemo, useState } from 'react'
import type { Band } from '../types'
import { getMemberGridLayout } from '../utils/memberGrid'
import { preloadImage } from '../utils/prepareExport'
import { MemberDropdown } from './MemberDropdown'

interface BandCardProps {
  band: Band
  selectedMemberNames: string[]
  onToggleMember: (memberName: string) => void
  screenshotMode: boolean
}

export function BandCard({
  band,
  selectedMemberNames,
  onToggleMember,
  screenshotMode,
}: BandCardProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const selectedMembers = useMemo(
    () =>
      selectedMemberNames
        .map((name) => band.members.find((m) => m.name === name))
        .filter((m): m is NonNullable<typeof m> => m !== undefined),
    [band.members, selectedMemberNames],
  )

  const isSelected = selectedMembers.length > 0
  const { cols, rows } = getMemberGridLayout(selectedMembers.length)

  useEffect(() => {
    selectedMembers.forEach((member) => preloadImage(member.image))
  }, [selectedMembers])

  const handleCardClick = () => {
    if (screenshotMode) return
    setDropdownOpen((open) => !open)
  }

  const memberLabel = isSelected
    ? `已选择 ${selectedMembers.map((m) => m.name).join('、')}`
    : '请选择成员'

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
        aria-label={`${band.name}，${memberLabel}`}
        aria-expanded={dropdownOpen}
      >
        <div className="band-card__content">
          {isSelected ? (
            <div
              className={[
                'band-card__member-grid',
                selectedMembers.length > 1 ? 'band-card__member-grid--multi' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
                gridTemplateRows: `repeat(${rows}, 1fr)`,
              }}
            >
              {selectedMembers.map((member) => (
                <img
                  key={member.name}
                  src={member.image}
                  alt={member.name}
                  className="band-card__photo"
                  loading="eager"
                  decoding="async"
                />
              ))}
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
          selectedNames={selectedMemberNames}
          isOpen={dropdownOpen}
          onToggle={onToggleMember}
          onClose={() => setDropdownOpen(false)}
        />
      )}
    </article>
  )
}
