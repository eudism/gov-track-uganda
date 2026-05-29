"use client"

import { MDAData, Report, initialMdaData } from './data'

const MDA_STORAGE_KEY = 'govtrack-mda-data'
const REPORTS_STORAGE_KEY = 'govtrack-reports'
const DRAFT_STORAGE_KEY = 'govtrack-draft-report'

// Helper to check if we're in the browser
const isBrowser = typeof window !== 'undefined'

// MDA Data Operations
export function getMdaData(): MDAData[] {
  if (!isBrowser) return initialMdaData
  
  const stored = localStorage.getItem(MDA_STORAGE_KEY)
  if (!stored) {
    localStorage.setItem(MDA_STORAGE_KEY, JSON.stringify(initialMdaData))
    return initialMdaData
  }
  
  try {
    return JSON.parse(stored)
  } catch {
    return initialMdaData
  }
}

export function updateMdaData(mdaId: string, updates: Partial<MDAData>): MDAData[] {
  if (!isBrowser) return initialMdaData
  
  const data = getMdaData()
  const index = data.findIndex(d => d.id === mdaId)
  
  if (index !== -1) {
    data[index] = { ...data[index], ...updates }
    localStorage.setItem(MDA_STORAGE_KEY, JSON.stringify(data))
  }
  
  return data
}

export function updateMdaFromReport(report: Report): MDAData[] {
  if (!isBrowser) return initialMdaData
  
  const data = getMdaData()
  const mda = data.find(d => d.name.toLowerCase().includes(report.mdaName.toLowerCase().split(' ')[0]))
  
  if (mda) {
    const budgetUtilization = report.budgetAllocated > 0 
      ? Math.round((report.budgetSpent / report.budgetAllocated) * 100)
      : 0
    
    const targetCompletion = report.status === 'On Track' ? Math.floor(Math.random() * 20) + 80
      : report.status === 'Delayed' ? Math.floor(Math.random() * 29) + 50
      : Math.floor(Math.random() * 50)
    
    mda.status = report.status
    mda.budget = budgetUtilization
    mda.target = targetCompletion
    mda.submitted = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    
    localStorage.setItem(MDA_STORAGE_KEY, JSON.stringify(data))
  }
  
  return data
}

// Reports Operations
export function getReports(): Report[] {
  if (!isBrowser) return []
  
  const stored = localStorage.getItem(REPORTS_STORAGE_KEY)
  if (!stored) return []
  
  try {
    return JSON.parse(stored)
  } catch {
    return []
  }
}

export function saveReport(report: Report): Report[] {
  if (!isBrowser) return []
  
  const reports = getReports()
  const existingIndex = reports.findIndex(r => r.id === report.id)
  
  if (existingIndex !== -1) {
    reports[existingIndex] = report
  } else {
    reports.push(report)
  }
  
  localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reports))
  
  // If submitted, also update MDA data
  if (!report.isDraft && report.submittedAt) {
    updateMdaFromReport(report)
  }
  
  return reports
}

// Draft Operations
export function getDraft(): Partial<Report> | null {
  if (!isBrowser) return null
  
  const stored = localStorage.getItem(DRAFT_STORAGE_KEY)
  if (!stored) return null
  
  try {
    return JSON.parse(stored)
  } catch {
    return null
  }
}

export function saveDraft(draft: Partial<Report>): void {
  if (!isBrowser) return
  localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft))
}

export function clearDraft(): void {
  if (!isBrowser) return
  localStorage.removeItem(DRAFT_STORAGE_KEY)
}

// Generate unique ID
export function generateId(): string {
  return `GT-2026-${Date.now().toString(36).toUpperCase()}`
}

// Reset all data (for testing)
export function resetAllData(): void {
  if (!isBrowser) return
  localStorage.removeItem(MDA_STORAGE_KEY)
  localStorage.removeItem(REPORTS_STORAGE_KEY)
  localStorage.removeItem(DRAFT_STORAGE_KEY)
}
