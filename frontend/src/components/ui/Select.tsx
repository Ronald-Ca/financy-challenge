import type { SelectHTMLAttributes, ReactNode } from 'react'
import { forwardRef } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  helper?: string
  error?: string
  icon?: ReactNode
  children: ReactNode
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, helper, error, icon, children, className = '', ...props }, ref) => {
    const hasError = !!error

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className={`font-medium ${hasError ? 'text-danger' : 'text-gray-700'}`} style={{ fontSize: '14px' }}>
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              {icon}
            </div>
          )}
          <select
            ref={ref}
            className={`
              w-full px-3 font-normal border bg-white text-gray-700 appearance-none cursor-pointer
              placeholder:text-gray-400
              focus:ring-2 focus:ring-brand-base focus:border-brand-base
              disabled:bg-gray-100 disabled:cursor-not-allowed
              ${icon ? 'pl-10' : ''}
              ${hasError ? 'border-danger focus:ring-danger focus:border-danger' : 'border-gray-300'}
              ${className}
            `}
            style={{ height: '48px', borderRadius: '8px', fontSize: '16px' }}
            {...props}
          >
            {children}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
            <svg width="16" height="16" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        {(helper || error) && (
          <span className={`text-xs ${hasError ? 'text-danger' : 'text-gray-500'}`}>
            {error || helper}
          </span>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'
