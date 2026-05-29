"use client"

import { cn } from '@/lib/utils'

interface SectorPillProps {
  sector: string
}

export function SectorPill({ sector }: SectorPillProps) {
  return (
    <span className="bg-blue-dim text-status-blue px-2 py-0.5 rounded text-[11px] font-medium">
      {sector}
    </span>
  )
}
