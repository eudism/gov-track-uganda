"use client"

import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: number | string
  change?: string
  changeType?: 'up' | 'down' | 'neutral'
  color: 'green' | 'amber' | 'red' | 'blue'
}

export function StatCard({ label, value, change, changeType = 'neutral', color }: StatCardProps) {
  const colorClasses = {
    green: 'before:bg-status-green',
    amber: 'before:bg-status-amber',
    red: 'before:bg-status-red',
    blue: 'before:bg-status-blue',
  }

  const changeColors = {
    up: 'text-status-green',
    down: 'text-status-red',
    neutral: 'text-text3 dark:text-muted-foreground',
  }

  return (
    <div
      className={cn(
        "bg-card border border-border rounded-lg p-5 relative overflow-hidden",
        "before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-[3px]",
        colorClasses[color]
      )}
    >
      <div className="text-[11px] font-semibold tracking-widest uppercase text-text3 dark:text-muted-foreground mb-2.5">
        {label}
      </div>
      <div className="font-serif text-4xl text-navy dark:text-cream leading-none">
        {value}
      </div>
      {change && (
        <div className={cn("text-xs mt-1.5", changeColors[changeType])}>
          {change}
        </div>
      )}
    </div>
  )
}

interface StatRowProps {
  children: React.ReactNode
}

export function StatRow({ children }: StatRowProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
      {children}
    </div>
  )
}
