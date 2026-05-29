"use client"

import { cn } from '@/lib/utils'

type Status = 'On Track' | 'Delayed' | 'Off Track' | 'Not Reported'

interface StatusBadgeProps {
  status: Status
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusClasses: Record<Status, string> = {
    'On Track': 'bg-green-dim text-status-green',
    'Delayed': 'bg-amber-dim text-status-amber',
    'Off Track': 'bg-red-dim text-status-red',
    'Not Reported': 'bg-muted text-text3 dark:text-muted-foreground',
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide whitespace-nowrap",
        "before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-current before:opacity-70 before:flex-shrink-0",
        statusClasses[status]
      )}
    >
      {status}
    </span>
  )
}
