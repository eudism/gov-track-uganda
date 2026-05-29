"use client"

import { cn } from '@/lib/utils'

interface NavTabsProps {
  currentView: 'mda' | 'opm' | 'public'
  onViewChange: (view: 'mda' | 'opm' | 'public') => void
}

export function NavTabs({ currentView, onViewChange }: NavTabsProps) {
  const tabs = [
    { id: 'mda' as const, label: 'MDA Data Entry' },
    { id: 'opm' as const, label: 'OPM Dashboard' },
    { id: 'public' as const, label: 'Public Transparency' },
  ]

  return (
    <nav className="bg-navy2 border-b border-cream/10 flex px-4 md:px-8 gap-0.5 overflow-x-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onViewChange(tab.id)}
          className={cn(
            "px-4 md:px-5 py-3.5 text-[13px] font-medium cursor-pointer border-b-2 border-transparent transition-all tracking-wide whitespace-nowrap",
            "text-cream/50 hover:text-cream",
            currentView === tab.id && "text-gold border-b-gold"
          )}
        >
          <span 
            className={cn(
              "inline-block w-1.5 h-1.5 rounded-full mr-2 bg-current opacity-50 align-middle relative -top-px",
              currentView === tab.id && "opacity-100"
            )}
          />
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
