'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { getCountryCallingCode } from 'react-phone-number-input'
import type { CountryCode } from 'libphonenumber-js'

interface CountryOption {
  value?: string
  label: string
  divider?: boolean
}

interface PhoneCountrySelectProps {
  value?: string
  onChange: (value?: string) => void
  options: CountryOption[]
  iconComponent?: React.ComponentType<{ country: string; label: string; aspectRatio?: number }>
  disabled?: boolean
  readOnly?: boolean
  name?: string
  'aria-label'?: string
}

export default function PhoneCountrySelect({
  value,
  onChange,
  options,
  iconComponent: FlagIcon,
  disabled,
  readOnly,
  ...rest
}: PhoneCountrySelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number } | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const selectedRef = useRef<HTMLButtonElement>(null)

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return
    const handler = (e: MouseEvent) => {
      const target = e.target as Node
      const clickedTrigger = containerRef.current?.contains(target)
      const clickedDropdown = dropdownRef.current?.contains(target)
      if (!clickedTrigger && !clickedDropdown) {
        setIsOpen(false)
        setSearch('')
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
        setSearch('')
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen])

  // Compute dropdown position and focus search when opening
  useEffect(() => {
    if (isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      setDropdownPos({
        top: rect.bottom + window.scrollY + 6,
        left: rect.left + window.scrollX - 8,
      })
      setTimeout(() => {
        searchInputRef.current?.focus()
        // Scroll within the list only, not the page
        if (selectedRef.current && listRef.current) {
          const list = listRef.current
          const item = selectedRef.current
          list.scrollTop = item.offsetTop - list.clientHeight / 2 + item.clientHeight / 2
        }
      }, 50)
    }
  }, [isOpen])

  // Reposition on scroll/resize
  useEffect(() => {
    if (!isOpen) return
    const reposition = () => {
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect()
        setDropdownPos({
          top: rect.bottom + window.scrollY + 6,
          left: rect.left + window.scrollX - 8,
        })
      }
    }
    window.addEventListener('scroll', reposition, true)
    window.addEventListener('resize', reposition)
    return () => {
      window.removeEventListener('scroll', reposition, true)
      window.removeEventListener('resize', reposition)
    }
  }, [isOpen])

  const getCallingCode = useCallback((countryCode: string) => {
    try {
      return '+' + getCountryCallingCode(countryCode as CountryCode)
    } catch {
      return ''
    }
  }, [])

  const filteredOptions = options.filter((opt) => {
    if (!search.trim()) return true
    if (opt.divider) return false
    const q = search.toLowerCase()
    const matchLabel = opt.label.toLowerCase().includes(q)
    const matchCode = opt.value?.toLowerCase().includes(q)
    const matchDial = opt.value ? getCallingCode(opt.value).includes(q) : false
    return matchLabel || matchCode || matchDial
  })

  const selectedOption = options.find((o) => o.value === value)

  const handleToggle = () => {
    if (disabled || readOnly) return
    setIsOpen((prev) => !prev)
    setSearch('')
  }

  const handleSelect = (optValue?: string) => {
    onChange(optValue)
    setIsOpen(false)
    setSearch('')
  }

  return (
    <div ref={containerRef} className="phone-country-select" {...rest}>
      {/* Trigger button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        className="phone-country-select__trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        {value && FlagIcon && (
          <FlagIcon country={value} label={selectedOption?.label || ''} aspectRatio={1.5} />
        )}
        <svg
          className={`phone-country-select__arrow ${isOpen ? 'phone-country-select__arrow--open' : ''}`}
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
        >
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Dropdown (portal) */}
      {isOpen && dropdownPos && createPortal(
        <div
          ref={dropdownRef}
          className="phone-country-select__dropdown"
          style={{ top: dropdownPos.top, left: dropdownPos.left }}
        >
          {/* Search */}
          <div className="phone-country-select__search-wrapper">
            <svg className="phone-country-select__search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar país..."
              className="phone-country-select__search"
              autoComplete="off"
            />
          </div>

          {/* List */}
          <div ref={listRef} className="phone-country-select__list" role="listbox">
            {filteredOptions.length === 0 && (
              <div className="phone-country-select__empty">
                Sin resultados
              </div>
            )}
            {filteredOptions.map((opt, idx) => {
              if (opt.divider) {
                return <div key={`divider-${idx}`} className="phone-country-select__divider" />
              }
              const isSelected = opt.value === value
              const callingCode = opt.value ? getCallingCode(opt.value) : ''
              return (
                <button
                  key={opt.value || `opt-${idx}`}
                  ref={isSelected ? selectedRef : undefined}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(opt.value)}
                  className={`phone-country-select__option ${isSelected ? 'phone-country-select__option--selected' : ''}`}
                >
                  {opt.value && FlagIcon && (
                    <span className="phone-country-select__option-flag">
                      <FlagIcon country={opt.value} label={opt.label} aspectRatio={1.5} />
                    </span>
                  )}
                  <span className="phone-country-select__option-label">{opt.label}</span>
                  {callingCode && (
                    <span className="phone-country-select__option-code">{callingCode}</span>
                  )}
                  {isSelected && (
                    <svg className="phone-country-select__check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>
              )
            })}
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}
