"use client"

import Image from 'next/image'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  currentView: 'mda' | 'opm' | 'public'
}

export function Header({ currentView }: HeaderProps) {
  const { theme, setTheme } = useTheme()
  
  const getRoleBadge = () => {
    switch (currentView) {
      case 'opm':
        return 'OPM Analyst — Monitoring'
      case 'public':
        return 'Public View'
      default:
        return 'MDA Officer — Min. of Health'
    }
  }

  return (
    <header className="bg-navy text-cream px-4 md:px-8 flex items-center justify-between h-16 border-b-2 border-gold sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-md overflow-hidden flex-shrink-0 flex items-center justify-center">
          <Image src="/logo.png" alt="GovTrack Logo" width={36} height={36} className="object-cover" />
        </div>
        <div>
          <Link href="/" className="font-serif text-lg md:text-xl text-cream tracking-wide">
            Gov<span className="text-gold">Track</span> Uganda
          </Link>
          <div className="text-[11px] text-cream/50 tracking-widest uppercase mt-0.5 hidden sm:block">
            Ministry of ICT &amp; National Guidance · FY 2025/26
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="bg-gold-dim border border-gold/30 text-gold2 px-3 py-1 rounded-full text-xs font-medium hidden sm:inline">
          {getRoleBadge()}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="text-cream hover:text-gold hover:bg-navy2"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </header>
  )
}
