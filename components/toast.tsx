"use client"

import { useEffect, useState } from 'react'
import { X, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  isVisible: boolean
  onClose: () => void
}

export function Toast({ message, isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose()
      }, 3500)
      return () => clearTimeout(timer)
    }
  }, [isVisible, onClose])

  return (
    <div
      className={cn(
        "fixed bottom-7 right-7 bg-navy dark:bg-navy2 text-cream border border-gold rounded-lg px-5 py-3.5 text-sm",
        "flex items-center gap-2.5 transition-all duration-300 z-50 max-w-[320px]",
        isVisible 
          ? "translate-y-0 opacity-100" 
          : "translate-y-20 opacity-0 pointer-events-none"
      )}
    >
      <div className="w-5 h-5 bg-gold rounded-full flex items-center justify-center text-navy flex-shrink-0">
        <CheckCircle className="w-3 h-3" />
      </div>
      <span className="flex-1">{message}</span>
      <button onClick={onClose} className="text-cream/50 hover:text-cream transition-colors">
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

// Hook for managing toast state
export function useToast() {
  const [toast, setToast] = useState({ message: '', isVisible: false })

  const showToast = (message: string) => {
    setToast({ message, isVisible: true })
  }

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }))
  }

  return { toast, showToast, hideToast }
}
