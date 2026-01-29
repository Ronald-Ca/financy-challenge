import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
}

export function Modal({ isOpen, onClose, title, description, children }: ModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const modal = (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      <div
        className="relative bg-white shadow-xl w-full max-w-md max-h-[calc(100vh-2rem)] overflow-y-auto border border-gray-200"
        style={{ padding: '24px', borderRadius: '12px' }}
      >
        <button
          onClick={onClose}
          className="absolute flex items-center justify-center border border-gray-300 text-gray-700 hover:text-gray-600 hover:bg-gray-50"
          style={{ right: '24px', top: '24px', width: '32px', height: '32px', borderRadius: '8px' }}
        >
          <X className="w-4 h-4" />
        </button>
        <div className="mb-6">
          <h2 className="font-semibold text-gray-800" style={{ fontSize: '16px' }}>{title}</h2>
          {description && (
            <p className="font-normal text-gray-600 mt-1" style={{ fontSize: '14px' }}>{description}</p>
          )}
        </div>
        {children}
      </div>
    </div>
  )

  return createPortal(modal, document.body)
}
