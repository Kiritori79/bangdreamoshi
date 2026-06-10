import { useEffect, useRef } from 'react'
import type { Member } from '../types'

interface MemberDropdownProps {
  members: Member[]
  selectedNames: string[]
  isOpen: boolean
  onToggle: (name: string) => void
  onClose: () => void
}

export function MemberDropdown({
  members,
  selectedNames,
  isOpen,
  onToggle,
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
      <div ref={menuRef} className="member-dropdown" role="listbox" aria-label="选择成员" aria-multiselectable="true">
        <div className="dropdown-header">
          选择成员（可多选）
          {selectedNames.length > 0 && (
            <span className="dropdown-header__count">已选 {selectedNames.length}</span>
          )}
        </div>
        <ul className="dropdown-list">
          {members.map((member) => {
            const isSelected = selectedNames.includes(member.name)
            return (
              <li key={member.name}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`dropdown-item${isSelected ? ' dropdown-item--selected' : ''}`}
                  onClick={() => onToggle(member.name)}
                >
                  <span>{member.name}</span>
                  {isSelected && <span className="dropdown-item__check">✓</span>}
                </button>
              </li>
            )
          })}
        </ul>
        <button type="button" className="dropdown-done" onClick={onClose}>
          完成
        </button>
      </div>
    </div>
  )
}
