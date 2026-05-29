"use client"

import { useState, useEffect } from 'react'
import { DataCard, CardHeader, CardContent } from '@/components/data-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CheckCircle, Upload } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Report } from '@/lib/data'
import { getDraft, saveDraft, saveReport, clearDraft, generateId } from '@/lib/storage'
import { sectors, quarters } from '@/lib/data'

interface MDAEntryViewProps {
  onToast: (message: string) => void
}

export function MDAEntryView({ onToast }: MDAEntryViewProps) {
  const [showAlert, setShowAlert] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState<'On Track' | 'Delayed' | 'Off Track' | null>(null)
  const [formData, setFormData] = useState({
    reportingOfficer: '',
    sector: 'Health Information Systems',
    quarter: 'Q3',
    programmeName: 'Uganda Health Management Information System (HMIS)',
    ndpReference: '',
    plannedOutput: '',
    actualOutput: '',
    budgetAllocated: '',
    budgetSpent: '',
    challenges: '',
    correctiveActions: '',
  })

  // Load draft on mount
  useEffect(() => {
    const draft = getDraft()
    if (draft) {
      setFormData({
        reportingOfficer: draft.reportingOfficer || '',
        sector: draft.sector || 'Health Information Systems',
        quarter: draft.quarter || 'Q3',
        programmeName: draft.programmeName || 'Uganda Health Management Information System (HMIS)',
        ndpReference: draft.ndpReference || '',
        plannedOutput: draft.plannedOutput || '',
        actualOutput: draft.actualOutput || '',
        budgetAllocated: draft.budgetAllocated?.toString() || '',
        budgetSpent: draft.budgetSpent?.toString() || '',
        challenges: draft.challenges || '',
        correctiveActions: draft.correctiveActions || '',
      })
      if (draft.status) {
        setSelectedStatus(draft.status as 'On Track' | 'Delayed' | 'Off Track')
      }
    }
  }, [])

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSelectStatus = (status: 'On Track' | 'Delayed' | 'Off Track') => {
    setSelectedStatus(status)
  }

  const handleSaveDraft = () => {
    const draft: Partial<Report> = {
      id: generateId(),
      mdaId: '1',
      mdaName: 'Ministry of Health',
      ...formData,
      budgetAllocated: parseFloat(formData.budgetAllocated) || 0,
      budgetSpent: parseFloat(formData.budgetSpent) || 0,
      status: selectedStatus || 'Delayed',
      isDraft: true,
      submittedAt: null,
    }
    saveDraft(draft)
    onToast('Draft saved · you can continue editing')
  }

  const handleSubmit = () => {
    if (!selectedStatus) {
      onToast('Please select a performance status')
      return
    }

    const report: Report = {
      id: generateId(),
      mdaId: '1',
      mdaName: 'Ministry of Health',
      ...formData,
      budgetAllocated: parseFloat(formData.budgetAllocated) || 0,
      budgetSpent: parseFloat(formData.budgetSpent) || 0,
      status: selectedStatus,
      isDraft: false,
      submittedAt: new Date().toISOString(),
    }

    saveReport(report)
    clearDraft()
    
    setShowAlert(true)
    onToast(`Report submitted to OPM · Ref: ${report.id}`)
    
    setTimeout(() => setShowAlert(false), 5000)
  }

  return (
    <div className="p-4 md:p-8 max-w-[1100px] mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start mb-7 gap-4">
        <div>
          <h1 className="font-serif text-2xl md:text-[26px] text-navy dark:text-cream leading-tight">
            Submit Performance Report
          </h1>
          <p className="text-sm text-text3 dark:text-muted-foreground mt-1">
            Ministry of Health · Q3 FY 2025/26 · Due 15 April 2026
          </p>
        </div>
        <div className="flex gap-2.5 w-full md:w-auto">
          <Button variant="outline" onClick={handleSaveDraft} className="flex-1 md:flex-none">
            Save draft
          </Button>
          <Button onClick={handleSubmit} className="flex-1 md:flex-none bg-gold hover:bg-gold2 text-navy">
            Submit to OPM →
          </Button>
        </div>
      </div>

      {/* Success Alert */}
      <div
        className={cn(
          "rounded-lg px-4 py-3.5 text-sm mb-5 items-center gap-2.5",
          "bg-green-dim border border-status-green/25 text-status-green",
          showAlert ? "flex" : "hidden"
        )}
      >
        <CheckCircle className="w-4 h-4" />
        <span>Report submitted successfully to OPM. Reference: GT-2026-MOH-Q3</span>
      </div>

      {/* Programme Details */}
      <DataCard>
        <CardHeader
          title="Programme Details"
          meta="Pre-filled from your MDA profile · confirm before submitting"
        />
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                Ministry / Department / Agency
              </Label>
              <Input
                value="Ministry of Health (MOH)"
                readOnly
                className="bg-cream2 dark:bg-navy3 text-text3 dark:text-muted-foreground cursor-default"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                Reporting Officer
              </Label>
              <Input
                placeholder="Full name"
                value={formData.reportingOfficer}
                onChange={(e) => handleInputChange('reportingOfficer', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                Sector
              </Label>
              <Select value={formData.sector} onValueChange={(v) => handleInputChange('sector', v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Health Information Systems">Health Information Systems</SelectItem>
                  <SelectItem value="Education Management">Education Management</SelectItem>
                  <SelectItem value="Revenue & Finance">Revenue & Finance</SelectItem>
                  <SelectItem value="Agriculture">Agriculture</SelectItem>
                  <SelectItem value="Land & Property">Land & Property</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                Reporting Quarter
              </Label>
              <Select value={formData.quarter} onValueChange={(v) => handleInputChange('quarter', v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {quarters.map(q => (
                    <SelectItem key={q.value} value={q.value}>{q.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                Programme Name
              </Label>
              <Input
                value={formData.programmeName}
                onChange={(e) => handleInputChange('programmeName', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                NDP III Output Reference
              </Label>
              <Input
                placeholder="e.g. Output 3.1.2"
                value={formData.ndpReference}
                onChange={(e) => handleInputChange('ndpReference', e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </DataCard>

      {/* Output Targets */}
      <DataCard>
        <CardHeader
          title="Output Targets vs Actuals"
          meta="Enter what was planned vs what was achieved this quarter"
        />
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                Planned output (target)
              </Label>
              <Input
                placeholder="e.g. 120 health facilities reporting on HMIS"
                value={formData.plannedOutput}
                onChange={(e) => handleInputChange('plannedOutput', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                Actual output achieved
              </Label>
              <Input
                placeholder="e.g. 98 health facilities reporting on HMIS"
                value={formData.actualOutput}
                onChange={(e) => handleInputChange('actualOutput', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                Budget allocated (UGX millions)
              </Label>
              <Input
                type="number"
                placeholder="e.g. 850"
                value={formData.budgetAllocated}
                onChange={(e) => handleInputChange('budgetAllocated', e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                Budget spent (UGX millions)
              </Label>
              <Input
                type="number"
                placeholder="e.g. 620"
                value={formData.budgetSpent}
                onChange={(e) => handleInputChange('budgetSpent', e.target.value)}
              />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                Key challenges / reasons for variance
              </Label>
              <Textarea
                placeholder="Briefly describe any barriers to achieving your targets this quarter..."
                value={formData.challenges}
                onChange={(e) => handleInputChange('challenges', e.target.value)}
                className="min-h-[80px] resize-y"
              />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <Label className="text-xs font-semibold tracking-wide uppercase text-text3 dark:text-muted-foreground">
                Corrective actions planned
              </Label>
              <Textarea
                placeholder="What steps will be taken next quarter to address challenges?"
                value={formData.correctiveActions}
                onChange={(e) => handleInputChange('correctiveActions', e.target.value)}
                className="min-h-[80px] resize-y"
              />
            </div>
          </div>
        </CardContent>
      </DataCard>

      {/* Performance Self-Rating */}
      <DataCard>
        <CardHeader
          title="Performance Self-Rating"
          meta="Rate overall programme delivery this quarter"
        />
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-2.5">
            {[
              { status: 'On Track' as const, color: 'green', desc: '≥80% of targets met' },
              { status: 'Delayed' as const, color: 'amber', desc: '50–79% of targets met' },
              { status: 'Off Track' as const, color: 'red', desc: 'Below 50% of targets' },
            ].map((item) => (
              <button
                key={item.status}
                onClick={() => handleSelectStatus(item.status)}
                className={cn(
                  "flex-1 border-[1.5px] border-border rounded-lg p-3 cursor-pointer text-center transition-all bg-card hover:border-gold",
                  selectedStatus === item.status && item.color === 'green' && "border-status-green bg-green-dim",
                  selectedStatus === item.status && item.color === 'amber' && "border-status-amber bg-amber-dim",
                  selectedStatus === item.status && item.color === 'red' && "border-status-red bg-red-dim"
                )}
              >
                <div
                  className={cn(
                    "w-3.5 h-3.5 rounded-full mx-auto mb-1.5",
                    item.color === 'green' && "bg-status-green",
                    item.color === 'amber' && "bg-status-amber",
                    item.color === 'red' && "bg-status-red"
                  )}
                />
                <div className="text-xs font-semibold text-text2 dark:text-cream">{item.status}</div>
                <div className="text-[11px] text-text3 dark:text-muted-foreground mt-0.5">{item.desc}</div>
              </button>
            ))}
          </div>
        </CardContent>
      </DataCard>

      {/* Supporting Evidence */}
      <DataCard>
        <CardHeader
          title="Supporting Evidence"
          meta="Optional but recommended · max 10MB per file"
        />
        <CardContent>
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer transition-colors hover:border-gold">
            <Upload className="w-7 h-7 mx-auto mb-2 text-text3 dark:text-muted-foreground" />
            <div className="font-semibold text-navy dark:text-cream mb-1">Upload supporting documents</div>
            <div className="text-xs text-text3 dark:text-muted-foreground">
              Progress reports, data extracts, photos · PDF, Excel, PNG accepted
            </div>
            <Button variant="outline" size="sm" className="mt-3.5 text-xs">
              Choose files
            </Button>
          </div>
        </CardContent>
      </DataCard>

      {/* Submit Buttons */}
      <div className="flex justify-end gap-3 mt-2">
        <Button variant="outline" onClick={handleSaveDraft}>
          Save draft
        </Button>
        <Button onClick={handleSubmit} className="bg-gold hover:bg-gold2 text-navy">
          Submit to OPM →
        </Button>
      </div>
    </div>
  )
}
