"use client"

import { useState, useEffect, useMemo } from 'react'
import { DataCard, CardHeader, CardContent } from '@/components/data-card'
import { StatCard, StatRow } from '@/components/stat-card'
import { StatusBadge } from '@/components/status-badge'
import { ProgressBar, MiniProgress } from '@/components/progress-bar'
import { SectorPill } from '@/components/sector-pill'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Download, Send } from 'lucide-react'
import { MDAData, sectorColors, sectors } from '@/lib/data'
import { getMdaData } from '@/lib/storage'

interface OPMDashboardViewProps {
  onToast: (message: string) => void
}

export function OPMDashboardView({ onToast }: OPMDashboardViewProps) {
  const [mdaData, setMdaData] = useState<MDAData[]>([])
  const [sectorFilter, setSectorFilter] = useState<string>('')
  const [statusFilter, setStatusFilter] = useState<string>('')

  // Load data on mount
  useEffect(() => {
    setMdaData(getMdaData())
  }, [])

  // Calculate stats
  const stats = useMemo(() => {
    return {
      onTrack: mdaData.filter(d => d.status === 'On Track').length,
      delayed: mdaData.filter(d => d.status === 'Delayed').length,
      offTrack: mdaData.filter(d => d.status === 'Off Track').length,
      notReported: mdaData.filter(d => d.status === 'Not Reported').length,
    }
  }, [mdaData])

  // Filter data
  const filteredData = useMemo(() => {
    let data = mdaData
    if (sectorFilter) data = data.filter(d => d.sector === sectorFilter)
    if (statusFilter) data = data.filter(d => d.status === statusFilter)
    return data
  }, [mdaData, sectorFilter, statusFilter])

  // Sector summary
  const sectorSummary = useMemo(() => {
    const summary: Record<string, { total: number; onTrack: number; delayed: number; offTrack: number; notReported: number; avgTarget: number[] }> = {}
    
    mdaData.forEach(d => {
      if (!summary[d.sector]) {
        summary[d.sector] = { total: 0, onTrack: 0, delayed: 0, offTrack: 0, notReported: 0, avgTarget: [] }
      }
      summary[d.sector].total++
      if (d.status === 'On Track') summary[d.sector].onTrack++
      else if (d.status === 'Delayed') summary[d.sector].delayed++
      else if (d.status === 'Off Track') summary[d.sector].offTrack++
      else summary[d.sector].notReported++
      if (d.target > 0) summary[d.sector].avgTarget.push(d.target)
    })

    return Object.entries(summary).map(([name, s]) => ({
      name,
      ...s,
      avg: s.avgTarget.length ? Math.round(s.avgTarget.reduce((a, b) => a + b, 0) / s.avgTarget.length) : 0,
      pct: Math.round((s.onTrack / s.total) * 100),
      color: sectorColors[name] || '#888',
    }))
  }, [mdaData])

  const handleExport = () => {
    onToast('GAPR export prepared · downloading CSV...')
  }

  const handleSendReminders = () => {
    onToast(`Reminders sent to ${stats.notReported} MDAs who have not yet reported`)
  }

  return (
    <div className="p-4 md:p-8 max-w-[1100px] mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start mb-7 gap-4">
        <div>
          <h1 className="font-serif text-2xl md:text-[26px] text-navy dark:text-cream leading-tight">
            OPM Performance Dashboard
          </h1>
          <p className="text-sm text-text3 dark:text-muted-foreground mt-1">
            All MDAs · Q3 FY 2025/26 · Last updated 3 April 2026
          </p>
        </div>
        <div className="flex gap-2.5 w-full md:w-auto">
          <Button variant="outline" onClick={handleExport} className="flex-1 md:flex-none">
            <Download className="w-4 h-4 mr-2" />
            Export GAPR data
          </Button>
          <Button onClick={handleSendReminders} className="flex-1 md:flex-none bg-gold hover:bg-gold2 text-navy">
            <Send className="w-4 h-4 mr-2" />
            Send reminders
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <StatRow>
        <StatCard label="On Track" value={stats.onTrack} change="↑ 3 from Q2" changeType="up" color="green" />
        <StatCard label="Delayed" value={stats.delayed} change="Same as Q2" changeType="neutral" color="amber" />
        <StatCard label="Off Track" value={stats.offTrack} change="↑ 1 from Q2" changeType="down" color="red" />
        <StatCard label="Not Reported" value={stats.notReported} change="Deadline: 15 Apr" changeType="down" color="blue" />
      </StatRow>

      {/* MDA Table */}
      <DataCard>
        <CardHeader title="MDA Performance Overview" meta={`${mdaData.length} MDAs tracked · click any row for details`}>
          <div className="flex gap-2.5 flex-wrap">
            <Select value={sectorFilter} onValueChange={setSectorFilter}>
              <SelectTrigger className="w-[140px] bg-white/10 border-cream/20 text-cream text-xs">
                <SelectValue placeholder="All sectors" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All sectors</SelectItem>
                {sectors.map(s => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px] bg-white/10 border-cream/20 text-cream text-xs">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="On Track">On Track</SelectItem>
                <SelectItem value="Delayed">Delayed</SelectItem>
                <SelectItem value="Off Track">Off Track</SelectItem>
                <SelectItem value="Not Reported">Not Reported</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent noPadding>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="bg-cream2 dark:bg-navy3 text-[11px] font-semibold tracking-wider uppercase text-text3 dark:text-muted-foreground px-5 py-3 text-left border-b border-border whitespace-nowrap">
                    MDA
                  </th>
                  <th className="bg-cream2 dark:bg-navy3 text-[11px] font-semibold tracking-wider uppercase text-text3 dark:text-muted-foreground px-5 py-3 text-left border-b border-border whitespace-nowrap">
                    Sector
                  </th>
                  <th className="bg-cream2 dark:bg-navy3 text-[11px] font-semibold tracking-wider uppercase text-text3 dark:text-muted-foreground px-5 py-3 text-left border-b border-border whitespace-nowrap">
                    Q3 Status
                  </th>
                  <th className="bg-cream2 dark:bg-navy3 text-[11px] font-semibold tracking-wider uppercase text-text3 dark:text-muted-foreground px-5 py-3 text-left border-b border-border whitespace-nowrap">
                    Target completion
                  </th>
                  <th className="bg-cream2 dark:bg-navy3 text-[11px] font-semibold tracking-wider uppercase text-text3 dark:text-muted-foreground px-5 py-3 text-left border-b border-border whitespace-nowrap">
                    Budget utilisation
                  </th>
                  <th className="bg-cream2 dark:bg-navy3 text-[11px] font-semibold tracking-wider uppercase text-text3 dark:text-muted-foreground px-5 py-3 text-left border-b border-border whitespace-nowrap">
                    Last submitted
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((d) => (
                  <tr key={d.id} className="hover:bg-navy/5 dark:hover:bg-cream/5 transition-colors cursor-pointer">
                    <td className="px-5 py-3.5 border-b border-border text-sm">
                      <div className="font-semibold text-navy dark:text-cream">{d.name}</div>
                      <div className="text-[11px] text-text3 dark:text-muted-foreground mt-0.5">{d.sub}</div>
                    </td>
                    <td className="px-5 py-3.5 border-b border-border">
                      <SectorPill sector={d.sector} />
                    </td>
                    <td className="px-5 py-3.5 border-b border-border">
                      <StatusBadge status={d.status} />
                    </td>
                    <td className="px-5 py-3.5 border-b border-border min-w-[150px]">
                      <ProgressBar value={d.target} />
                    </td>
                    <td className="px-5 py-3.5 border-b border-border min-w-[150px]">
                      <ProgressBar value={d.budget} />
                    </td>
                    <td className="px-5 py-3.5 border-b border-border text-xs text-text3 dark:text-muted-foreground">
                      {d.submitted}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </DataCard>

      {/* Sector Summary */}
      <DataCard>
        <CardHeader title="Sector-Level Summary" meta="Aggregate view for Cabinet reporting" />
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sectorSummary.map((sector) => (
              <div
                key={sector.name}
                className="bg-card border border-border rounded-lg p-5 cursor-pointer transition-all hover:border-gold hover:shadow-md"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="font-semibold text-navy dark:text-cream text-sm">{sector.name}</div>
                  <StatusBadge
                    status={sector.pct >= 75 ? 'On Track' : sector.pct >= 50 ? 'Delayed' : 'Off Track'}
                  />
                </div>
                <div className="text-xs text-text3 dark:text-muted-foreground mb-2.5">
                  {sector.total} MDA{sector.total > 1 ? 's' : ''} · avg {sector.avg}% target achieved
                </div>
                <MiniProgress value={sector.pct} color={sector.color} />
                <div className="flex gap-2 mt-2 text-[11px] flex-wrap">
                  <span className="text-status-green">●{sector.onTrack} on track</span>
                  <span className="text-status-amber">●{sector.delayed} delayed</span>
                  <span className="text-status-red">●{sector.offTrack} off track</span>
                  {sector.notReported > 0 && (
                    <span className="text-text3 dark:text-muted-foreground">●{sector.notReported} pending</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </DataCard>
    </div>
  )
}
