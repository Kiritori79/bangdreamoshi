import { useEffect, useRef } from 'react'
import type { Member } from '../types'

interface MemberDropdownProps {
  members: Member[]
  selectedName: string | null
  isOpen: boolean
  onSelect: (name: string) => void
  onClose: () => void
}

export function MemberDropdown({
  members,
  selectedName,
  isOpen,
  onSelect,
  onClose,
}: MemberDropdownProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="dropdown-backdrop" aria-hidden="true">
      <div ref={menuRef} className="member-dropdown" role="listbox" aria-label="选择成员">
        <div className="dropdown-header">选择成员</div>
        <ul className="dropdown-list">
          {members.map((member) => {
            const isSelected = member.name === selectedName
            return (
              <li key={member.name}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`dropdown-item${isSelected ? ' dropdown-item--selected' : ''}`}
                  onClick={() => {
                    onSelect(member.name)
                    onClose()
                  }}
                >
                  <span>{member.name}</span>
                  {isSelected && <span className="dropdown-item__check">✓</span>}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
