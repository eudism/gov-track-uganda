"use client"

import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value: number
  showPercentage?: boolean
  size?: 'sm' | 'md'
}

export function ProgressBar({ value, showPercentage = true, size = 'md' }: ProgressBarProps) {
  const getColorClass = (val: number) => {
    if (val >= 75) return 'bg-status-green'
    if (val >= 50) return 'bg-status-amber'
    return 'bg-status-red'
  }

  return (
    <div className="flex items-center gap-2.5">
      <div className={cn(
        "flex-1 bg-cream2 dark:bg-navy3 rounded overflow-hidden",
        size === 'sm' ? 'h-1 min-w-[60px]' : 'h-1.5 min-w-[80px]'
      )}>
        <div
          className={cn(
            "h-full rounded transition-all duration-500",
            getColorClass(value)
          )}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
      {showPercentage && (
        <span className="text-xs font-semibold text-text2 dark:text-muted-foreground min-w-[36px] text-right">
          {value > 0 ? `${value}%` : '—'}
        </span>
      )}
    </div>
  )
}

interface MiniProgressProps {
  value: number
  color?: string
}

export function MiniProgress({ value, color }: MiniProgressProps) {
  return (
    <div className="h-1 bg-cream2 dark:bg-navy3 rounded overflow-hidden">
      <div
        className="h-full rounded transition-all duration-500"
        style={{ 
          width: `${Math.min(value, 100)}%`,
          backgroundColor: color || (value >= 75 ? '#2E8B57' : value >= 50 ? '#D48A1A' : '#C94040')
        }}
      />
    </div>
  )
}
