import type { InputHTMLAttributes, ReactNode } from 'react'
import { forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helper?: string
  error?: string
  icon?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, helper, error, icon, className = '', ...props }, ref) => {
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
          <input
            ref={ref}
            className={`
              w-full px-3 font-normal border bg-white text-gray-800
              placeholder:text-gray-400
              focus:ring-2 focus:ring-brand-base focus:border-brand-base
              disabled:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-400
              ${icon ? 'pl-10' : ''}
              ${hasError ? 'border-danger focus:ring-danger focus:border-danger' : 'border-gray-300'}
              ${className}
            `}
            style={{ height: '48px', borderRadius: '8px', fontSize: '16px' }}
            {...props}
          />
        </div>
        {(helper || error) && (
          <span className={`text-xs font-normal ${hasError ? 'text-danger' : 'text-gray-500'}`}>
            {error || helper}
          </span>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
