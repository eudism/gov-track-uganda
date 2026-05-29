"use client"

import { useState } from 'react'
import { Header } from '@/components/header'
import { NavTabs } from '@/components/nav-tabs'
import { MDAEntryView } from '@/components/views/mda-entry-view'
import { OPMDashboardView } from '@/components/views/opm-dashboard-view'
import { PublicView } from '@/components/views/public-view'
import { Toast, useToast } from '@/components/toast'

export default function GovTrackPage() {
  const [currentView, setCurrentView] = useState<'mda' | 'opm' | 'public'>('mda')
  const { toast, showToast, hideToast } = useToast()

  return (
    <div className="min-h-screen bg-background">
      <Header currentView={currentView} />
      <NavTabs currentView={currentView} onViewChange={setCurrentView} />
      
      <main>
        {currentView === 'mda' && <MDAEntryView onToast={showToast} />}
        {currentView === 'opm' && <OPMDashboardView onToast={showToast} />}
        {currentView === 'public' && <PublicView onToast={showToast} />}
      </main>

      <Toast message={toast.message} isVisible={toast.isVisible} onClose={hideToast} />
    </div>
  )
}