// MDA Data Types
export interface MDAData {
  id: string
  name: string
  sub: string
  sector: string
  status: 'On Track' | 'Delayed' | 'Off Track' | 'Not Reported'
  target: number
  budget: number
  submitted: string
}

// Report Types
export interface Report {
  id: string
  mdaId: string
  mdaName: string
  reportingOfficer: string
  sector: string
  quarter: string
  programmeName: string
  ndpReference: string
  plannedOutput: string
  actualOutput: string
  budgetAllocated: number
  budgetSpent: number
  challenges: string
  correctiveActions: string
  status: 'On Track' | 'Delayed' | 'Off Track'
  submittedAt: string | null
  isDraft: boolean
}

// Sector Colors
export const sectorColors: Record<string, string> = {
  Health: '#2E8B57',
  Education: '#2A6DB5',
  Finance: '#B5860D',
  Agriculture: '#6B8E23',
  Infrastructure: '#4682B4',
  Justice: '#8B4513',
  Land: '#8B6914',
  Social: '#9370DB',
  ICT: '#20B2AA',
  Energy: '#FF6347',
  Environment: '#228B22',
  Tourism: '#FF8C00',
}

// Initial MDA Data
export const initialMdaData: MDAData[] = [
  { id: '1', name: 'Ministry of Health', sub: 'MOH', sector: 'Health', status: 'On Track', target: 82, budget: 74, submitted: '2 Apr 2026' },
  { id: '2', name: 'Ministry of Education', sub: 'MoES', sector: 'Education', status: 'On Track', target: 78, budget: 81, submitted: '1 Apr 2026' },
  { id: '3', name: 'Uganda Revenue Authority', sub: 'URA', sector: 'Finance', status: 'On Track', target: 91, budget: 88, submitted: '31 Mar 2026' },
  { id: '4', name: 'Ministry of Agriculture', sub: 'MAAIF', sector: 'Agriculture', status: 'Delayed', target: 61, budget: 55, submitted: '3 Apr 2026' },
  { id: '5', name: 'Ministry of Works & Transport', sub: 'MoWT', sector: 'Infrastructure', status: 'On Track', target: 85, budget: 79, submitted: '30 Mar 2026' },
  { id: '6', name: 'Uganda Prisons Service', sub: 'UPS', sector: 'Justice', status: 'Off Track', target: 42, budget: 38, submitted: '2 Apr 2026' },
  { id: '7', name: 'Ministry of Lands', sub: 'MLHUD', sector: 'Land', status: 'Delayed', target: 58, budget: 62, submitted: '1 Apr 2026' },
  { id: '8', name: 'Ministry of Finance', sub: 'MoFPED', sector: 'Finance', status: 'On Track', target: 88, budget: 92, submitted: '29 Mar 2026' },
  { id: '9', name: 'National Water & Sewerage', sub: 'NWSC', sector: 'Infrastructure', status: 'On Track', target: 80, budget: 77, submitted: '2 Apr 2026' },
  { id: '10', name: 'Ministry of Gender & Labour', sub: 'MGLSD', sector: 'Social', status: 'Delayed', target: 54, budget: 49, submitted: '3 Apr 2026' },
  { id: '11', name: 'Uganda National Roads Auth.', sub: 'UNRA', sector: 'Infrastructure', status: 'On Track', target: 76, budget: 71, submitted: '31 Mar 2026' },
  { id: '12', name: 'Ministry of Justice', sub: 'MoJCA', sector: 'Justice', status: 'Delayed', target: 63, budget: 58, submitted: '1 Apr 2026' },
  { id: '13', name: 'National Drug Authority', sub: 'NDA', sector: 'Health', status: 'On Track', target: 84, budget: 80, submitted: '2 Apr 2026' },
  { id: '14', name: 'Ministry of ICT', sub: 'MoICT', sector: 'ICT', status: 'On Track', target: 90, budget: 85, submitted: '28 Mar 2026' },
  { id: '15', name: 'Uganda Communications Comm.', sub: 'UCC', sector: 'ICT', status: 'On Track', target: 87, budget: 83, submitted: '1 Apr 2026' },
  { id: '16', name: 'Ministry of Internal Affairs', sub: 'MoIA', sector: 'Justice', status: 'Off Track', target: 38, budget: 32, submitted: '2 Apr 2026' },
  { id: '17', name: 'KCCA', sub: 'KCCA', sector: 'Infrastructure', status: 'On Track', target: 79, budget: 74, submitted: '31 Mar 2026' },
  { id: '18', name: 'Ministry of Energy', sub: 'MoEMD', sector: 'Energy', status: 'Delayed', target: 67, budget: 60, submitted: '3 Apr 2026' },
  { id: '19', name: 'Uganda Electricity Reg. Auth.', sub: 'ERA', sector: 'Energy', status: 'Not Reported', target: 0, budget: 0, submitted: '—' },
  { id: '20', name: 'Ministry of Tourism', sub: 'MoTWA', sector: 'Tourism', status: 'Not Reported', target: 0, budget: 0, submitted: '—' },
  { id: '21', name: 'National Environment Mgmt Auth.', sub: 'NEMA', sector: 'Environment', status: 'Off Track', target: 44, budget: 40, submitted: '2 Apr 2026' },
  { id: '22', name: 'Uganda National Bureau of Std.', sub: 'UNBS', sector: 'Finance', status: 'On Track', target: 83, budget: 78, submitted: '30 Mar 2026' },
  { id: '23', name: 'Ministry of Water', sub: 'MWE', sector: 'Infrastructure', status: 'On Track', target: 77, budget: 72, submitted: '1 Apr 2026' },
  { id: '24', name: 'Public Service Commission', sub: 'PSC', sector: 'Social', status: 'Not Reported', target: 0, budget: 0, submitted: '—' },
  { id: '25', name: 'Uganda Human Rights Comm.', sub: 'UHRC', sector: 'Justice', status: 'On Track', target: 81, budget: 76, submitted: '2 Apr 2026' },
  { id: '26', name: 'Ministry of Foreign Affairs', sub: 'MFAIC', sector: 'Social', status: 'Delayed', target: 59, budget: 53, submitted: '3 Apr 2026' },
  { id: '27', name: 'National Planning Authority', sub: 'NPA', sector: 'Finance', status: 'On Track', target: 86, budget: 81, submitted: '31 Mar 2026' },
  { id: '28', name: 'Ministry of Science & Tech.', sub: 'MoST', sector: 'ICT', status: 'Not Reported', target: 0, budget: 0, submitted: '—' },
  { id: '29', name: 'Uganda Police Force', sub: 'UPF', sector: 'Justice', status: 'Off Track', target: 40, budget: 36, submitted: '3 Apr 2026' },
  { id: '30', name: 'Ministry of Defence', sub: 'MoD', sector: 'Justice', status: 'Not Reported', target: 0, budget: 0, submitted: '—' },
  { id: '31', name: 'Electoral Commission', sub: 'EC', sector: 'Social', status: 'On Track', target: 75, budget: 70, submitted: '1 Apr 2026' },
  { id: '32', name: 'Bank of Uganda', sub: 'BOU', sector: 'Finance', status: 'On Track', target: 93, budget: 90, submitted: '28 Mar 2026' },
]

export const sectors = [
  'Health',
  'Education',
  'Finance',
  'Agriculture',
  'Infrastructure',
  'Justice',
  'Land',
  'Social',
  'ICT',
  'Energy',
  'Environment',
  'Tourism',
]

export const quarters = [
  { value: 'Q1', label: 'Q1 — July to September 2025' },
  { value: 'Q2', label: 'Q2 — October to December 2025' },
  { value: 'Q3', label: 'Q3 — January to March 2026' },
  { value: 'Q4', label: 'Q4 — April to June 2026' },
]
