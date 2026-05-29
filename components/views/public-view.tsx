"use client"

import { useState, useEffect, useMemo } from 'react'
import { MiniProgress } from '@/components/progress-bar'
import { Button } from '@/components/ui/button'
import { Download, AlertCircle, Share2 } from 'lucide-react'
import { MDAData, sectorColors } from '@/lib/data'
import { getMdaData } from '@/lib/storage'

interface PublicViewProps {
  onToast: (message: string) => void
}

export function PublicView({ onToast }: PublicViewProps) {
  const [mdaData, setMdaData] = useState<MDAData[]>([])

  // Load data on mount
  useEffect(() => {
    setMdaData(getMdaData())
  }, [])

  // Sector summary for public view
  const sectorSummary = useMemo(() => {
    const summary: Record<string, { total: number; onTrack: number; delayed: number; offTrack: number; notReported: number; targets: number[] }> = {}
    
    mdaData.forEach(d => {
      if (!summary[d.sector]) {
        summary[d.sector] = { total: 0, onTrack: 0, delayed: 0, offTrack: 0, notReported: 0, targets: [] }
      }
      summary[d.sector].total++
      if (d.status === 'On Track') summary[d.sector].onTrack++
      else if (d.status === 'Delayed') summary[d.sector].delayed++
      else if (d.status === 'Off Track') summary[d.sector].offTrack++
      else summary[d.sector].notReported++
      if (d.target > 0) summary[d.sector].targets.push(d.target)
    })

    return Object.entries(summary).map(([name, s]) => ({
      name,
      ...s,
      avg: s.targets.length ? Math.round(s.targets.reduce((a, b) => a + b, 0) / s.targets.length) : 0,
      color: sectorColors[name] || '#888',
    }))
  }, [mdaData])

  const handleDownload = () => {
    onToast('Downloading full dataset...')
  }

  const handleReport = () => {
    onToast('Opening issue reporter...')
  }

  const handleShare = () => {
    onToast('Link copied to clipboard!')
  }

  return (
    <div className="p-4 md:p-8 max-w-[1100px] mx-auto">
      {/* Hero Header */}
      <div className="bg-navy text-cream p-8 md:p-12 text-center border-b-[3px] border-gold rounded-t-lg -mx-4 md:-mx-8 -mt-4 md:-mt-8 mb-8">
        <h1 className="font-serif text-2xl md:text-[32px] mb-2 text-cream">
          Uganda Government Performance
        </h1>
        <p className="text-cream/60 text-sm">
          Real-time tracking of how your government is delivering against national targets · FY 2025/26
        </p>
      </div>

      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start mb-7 gap-4">
        <div>
          <h2 className="font-serif text-xl md:text-[26px] text-navy dark:text-cream leading-tight">
            Performance by Sector
          </h2>
          <p className="text-sm text-text3 dark:text-muted-foreground mt-1">
            Click any sector to see which MDAs are delivering — and which are not
          </p>
        </div>
        <div className="text-right text-xs text-text3 dark:text-muted-foreground">
          <div>Data as of 3 April 2026</div>
          <button
            onClick={handleDownload}
            className="text-gold hover:text-gold2 transition-colors mt-1 inline-flex items-center gap-1"
          >
            <Download className="w-3 h-3" />
            Download full dataset →
          </button>
        </div>
      </div>

      {/* Sector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-7">
        {sectorSummary.map((sector) => (
          <div
            key={sector.name}
            className="bg-card border border-border rounded-lg p-5 cursor-pointer transition-all hover:border-gold hover:shadow-lg"
          >
            <div className="flex items-center gap-2.5 mb-3.5">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: sector.color }}
              />
              <div className="font-serif text-base text-navy dark:text-cream">{sector.name}</div>
            </div>
            <div className="flex gap-3 mb-2.5">
              <div className="flex-1 text-center">
                <div className="font-serif text-xl text-status-green">{sector.onTrack}</div>
                <div className="text-[10px] uppercase tracking-wide text-text3 dark:text-muted-foreground mt-0.5">
                  On Track
                </div>
              </div>
              <div className="flex-1 text-center">
                <div className="font-serif text-xl text-status-amber">{sector.delayed}</div>
                <div className="text-[10px] uppercase tracking-wide text-text3 dark:text-muted-foreground mt-0.5">
                  Delayed
                </div>
              </div>
              <div className="flex-1 text-center">
                <div className="font-serif text-xl text-status-red">{sector.offTrack}</div>
                <div className="text-[10px] uppercase tracking-wide text-text3 dark:text-muted-foreground mt-0.5">
                  Off Track
                </div>
              </div>
            </div>
            <div className="text-xs text-text3 dark:text-muted-foreground mb-2">
              Avg. {sector.avg}% of targets achieved this quarter
            </div>
            <MiniProgress value={sector.avg} color={sector.color} />
          </div>
        ))}
      </div>

      {/* Footer Banner */}
      <div className="bg-navy text-cream rounded-lg p-6 md:px-7 mt-2 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <div className="font-serif text-base mb-1">Built by Ugandan innovators, for Uganda.</div>
          <div className="text-xs text-cream/50">
            GovTrack Uganda · Ministry of ICT &amp; National Guidance Innovator Registry · gdr.go.ug
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReport}
            className="flex-1 md:flex-none text-cream border-cream/20 hover:bg-navy2 text-xs"
          >
            <AlertCircle className="w-3 h-3 mr-1.5" />
            Report an issue
          </Button>
          <Button
            size="sm"
            onClick={handleShare}
            className="flex-1 md:flex-none bg-gold hover:bg-gold2 text-navy text-xs"
          >
            <Share2 className="w-3 h-3 mr-1.5" />
            Share this data
          </Button>
        </div>
      </div>
    </div>
  )
}
