'use client'

import { cn } from '@/lib/utils'
import { ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export interface Country {
  code: string
  dialCode: string
  flag: string
  name: string
}

const countries: Country[] = [
  { code: 'MX', dialCode: '+52', flag: '🇲🇽', name: 'México' },
  { code: 'US', dialCode: '+1', flag: '🇺🇸', name: 'Estados Unidos' },
  { code: 'CO', dialCode: '+57', flag: '🇨🇴', name: 'Colombia' },
  { code: 'AR', dialCode: '+54', flag: '🇦🇷', name: 'Argentina' },
  { code: 'CL', dialCode: '+56', flag: '🇨🇱', name: 'Chile' },
  { code: 'PE', dialCode: '+51', flag: '🇵🇪', name: 'Perú' },
  { code: 'ES', dialCode: '+34', flag: '🇪🇸', name: 'España' },
  { code: 'GT', dialCode: '+502', flag: '🇬🇹', name: 'Guatemala' },
  { code: 'EC', dialCode: '+593', flag: '🇪🇨', name: 'Ecuador' },
  { code: 'VE', dialCode: '+58', flag: '🇻🇪', name: 'Venezuela' },
  { code: 'BR', dialCode: '+55', flag: '🇧🇷', name: 'Brasil' },
  { code: 'CA', dialCode: '+1', flag: '🇨🇦', name: 'Canadá' },
]

interface CountryCodeSelectProps {
  value: Country
  onChange: (country: Country) => void
  className?: string
}

export default function CountryCodeSelect({
  value,
  onChange,
  className,
}: CountryCodeSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={dropdownRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 px-3 py-3 bg-neutral-100 border-r border-neutral-200 rounded-l-xl hover:bg-neutral-200 transition-colors min-w-[90px]"
      >
        <span className="text-xl">{value.flag}</span>
        <span className="text-sm font-medium text-neutral-700">{value.dialCode}</span>
        <ChevronDown className={cn('w-4 h-4 text-neutral-500 transition-transform', isOpen && 'rotate-180')} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-neutral-200 rounded-xl shadow-xl z-50 max-h-64 overflow-y-auto">
          {countries.map((country) => (
            <button
              key={country.code}
              type="button"
              onClick={() => {
                onChange(country)
                setIsOpen(false)
              }}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 hover:bg-neutral-50 transition-colors text-left',
                value.code === country.code && 'bg-primary-yellow/10'
              )}
            >
              <span className="text-xl">{country.flag}</span>
              <span className="flex-1 text-sm text-neutral-900">{country.name}</span>
              <span className="text-sm text-neutral-500">{country.dialCode}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export { countries }
