"use client"

import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
}

export function DataCard({ children, className }: CardProps) {
  return (
    <div className={cn(
      "bg-card border border-border rounded-lg overflow-hidden shadow-sm mb-6",
      className
    )}>
      {children}
    </div>
  )
}

interface CardHeaderProps {
  title: string
  meta?: string
  children?: React.ReactNode
}

export function CardHeader({ title, meta, children }: CardHeaderProps) {
  return (
    <div className="p-4 md:px-6 md:py-4 border-b border-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-navy text-cream">
      <div>
        <h3 className="font-serif text-base md:text-lg text-cream">{title}</h3>
        {meta && <p className="text-xs text-cream/50 mt-0.5">{meta}</p>}
      </div>
      {children}
    </div>
  )
}

interface CardContentProps {
  children: React.ReactNode
  className?: string
  noPadding?: boolean
}

export function CardContent({ children, className, noPadding }: CardContentProps) {
  return (
    <div className={cn(!noPadding && "p-4 md:p-6", className)}>
      {children}
    </div>
  )
}
