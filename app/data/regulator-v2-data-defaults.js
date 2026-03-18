/**
 * Regulator Environment Platform (v2) – default data.
 * Single trusted regulatory workspace: dashboard, organisation intelligence, cases Kanban,
 * obligations monitor, risk & analytics, system activity, reporting, data governance.
 */

const baseDefaults = require('./regulator-data-defaults.js')

module.exports = Object.assign({}, baseDefaults, {
  // ------------------------------------------
  // v2 Unified Dashboard
  // ------------------------------------------
  'regulator-v2-alerts': [
    { id: 'ALT001', type: 'Non-compliance', severity: 'High', organisationId: 'PRD004', organisationName: 'Packaging Solutions UK', summary: 'Missing 2025 submission and unpaid fees', createdAt: '2025-02-10' },
    { id: 'ALT002', type: 'Unusual activity', severity: 'Medium', organisationId: 'PRD001', organisationName: 'Direct Producer Ltd', summary: 'Year-on-year tonnage variance >15%', createdAt: '2025-04-01' },
    { id: 'ALT003', type: 'Missing filing', severity: 'Medium', organisationId: 'PRD002', organisationName: 'North Region Ltd', summary: 'PRN shortfall – plastic', createdAt: '2025-03-20' }
  ],
  'regulator-v2-high-risk-organisations': [
    { id: 'PRD004', name: 'Packaging Solutions UK', riskScore: 92, riskCategory: 'High', drivers: ['Missing submission', 'Overdue fees', 'Companies House mismatch'] },
    { id: 'PRD002', name: 'North Region Ltd', riskScore: 68, riskCategory: 'Medium', drivers: ['PRN shortfall', 'Late submission history'] },
    { id: 'PRD001', name: 'Direct Producer Ltd', riskScore: 45, riskCategory: 'Medium', drivers: ['Tonnage variance'] },
    { id: 'PRD003', name: 'South East Packaging Ltd', riskScore: 12, riskCategory: 'Low', drivers: [] }
  ],
  'regulator-v2-obligations-due-this-week': [
    { organisationId: 'PRD004', organisationName: 'Packaging Solutions UK', obligation: '2025 packaging data', dueDate: '2025-04-15', status: 'Overdue' },
    { organisationId: 'PRD002', organisationName: 'North Region Ltd', obligation: 'PRN evidence – plastic', dueDate: '2025-04-18', status: 'Due' }
  ],
  'regulator-v2-compliance-snapshot': {
    compliantPercent: 50,
    overduePercent: 25,
    underReviewPercent: 25,
    totalOrganisations: 4,
    compliantCount: 2,
    overdueCount: 1,
    underReviewCount: 1
  },
  // Monthly compliance rate: last 2 full years + year to date; overall improving trend, std dev ~1
  'regulator-v2-compliance-trend': [
    { period: 'Jan 2025', rate: 51.8, year: 2025, monthIndex: 1 },
    { period: 'Feb 2025', rate: 51.4, year: 2025, monthIndex: 2 },
    { period: 'Mar 2025', rate: 52.3, year: 2025, monthIndex: 3 },
    { period: 'Apr 2025', rate: 52.0, year: 2025, monthIndex: 4 }
  ],
  'regulator-v2-compliance-trend-yoy': {
    2023: [
      { month: 'Jan', monthIndex: 1, rate: 45.3 }, { month: 'Feb', monthIndex: 2, rate: 45.1 },
      { month: 'Mar', monthIndex: 3, rate: 46.2 }, { month: 'Apr', monthIndex: 4, rate: 45.8 },
      { month: 'May', monthIndex: 5, rate: 46.5 }, { month: 'Jun', monthIndex: 6, rate: 46.0 },
      { month: 'Jul', monthIndex: 7, rate: 47.2 }, { month: 'Aug', monthIndex: 8, rate: 46.8 },
      { month: 'Sep', monthIndex: 9, rate: 47.5 }, { month: 'Oct', monthIndex: 10, rate: 48.0 },
      { month: 'Nov', monthIndex: 11, rate: 47.6 }, { month: 'Dec', monthIndex: 12, rate: 48.2 }
    ],
    2024: [
      { month: 'Jan', monthIndex: 1, rate: 48.5 }, { month: 'Feb', monthIndex: 2, rate: 48.2 },
      { month: 'Mar', monthIndex: 3, rate: 49.3 }, { month: 'Apr', monthIndex: 4, rate: 49.0 },
      { month: 'May', monthIndex: 5, rate: 49.8 }, { month: 'Jun', monthIndex: 6, rate: 49.2 },
      { month: 'Jul', monthIndex: 7, rate: 50.1 }, { month: 'Aug', monthIndex: 8, rate: 50.5 },
      { month: 'Sep', monthIndex: 9, rate: 50.8 }, { month: 'Oct', monthIndex: 10, rate: 51.2 },
      { month: 'Nov', monthIndex: 11, rate: 51.0 }, { month: 'Dec', monthIndex: 12, rate: 51.5 }
    ],
    2025: [
      { month: 'Jan', monthIndex: 1, rate: 51.8 }, { month: 'Feb', monthIndex: 2, rate: 51.4 },
      { month: 'Mar', monthIndex: 3, rate: 52.3 }, { month: 'Apr', monthIndex: 4, rate: 52.0 }
    ]
  },
  // Risk indicators trend: annual time series, 2 points per year (6-month figures), 2021–2027 (trends fall in 2026–2027)
  'regulator-v2-risk-indicators-trend': (function () {
    var monthly = []
    var totalMonths = 84
    for (var i = 0; i < totalMonths; i++) {
      var y = 2021 + Math.floor(i / 12)
      var t = Math.min(i / 60, 1)
      var fall = i >= 60 ? (1 - (i - 60) / 24 * 0.5) : 1
      var j = i - 60
      var variance = function (base, bumpMonth, bumpAmt, wave) {
        if (i < 60) return base
        var v = fall * base
        if (wave) v *= (0.92 + 0.16 * (j % 6) / 6)
        if (bumpMonth >= 0 && j >= bumpMonth && j < bumpMonth + 3) v *= (1 + bumpAmt * (1 - (j - bumpMonth) / 3))
        return v
      }
      var d = Math.max(0, 2 + t * 5 + (i === 8 || i === 35 ? 4 : 0) + (i % 6 === 3 ? 2 : 0))
      var m = Math.max(0, 3 + t * 6 + (i === 18 || i === 41 ? 5 : 0) + (i % 10 === 7 ? 3 : 0))
      var ta = Math.max(0, 1 + t * 7 + (i === 22 || i === 48 ? 6 : 0) + (i % 8 === 2 ? 4 : 0))
      var f = Math.max(0, 1 + t * 5 + (i === 30 || i === 52 ? 5 : 0) + (i % 9 === 5 ? 3 : 0))
      monthly.push({
        year: y,
        dropOffs: Math.round(100 * variance(d, 2, 0.12, true)),
        missedObligations: Math.round(100 * variance(m, 5, 0.06, true)),
        transactionAnomalies: Math.round(100 * variance(ta, 8, -0.08, true)),
        financialInconsistencies: Math.round(100 * variance(f, 14, 0.1, true))
      })
    }
    var halfYears = []
    for (var h = 0; h < totalMonths; h += 6) {
      var slice = monthly.slice(h, h + 6)
      var year = 2021 + Math.floor(h / 12)
      var periodLabel = (h % 12 === 0) ? 'Jan–Jun ' + year : 'Jul–Dec ' + year
      halfYears.push({
        period: periodLabel,
        year: year,
        half: Math.floor((h % 12) / 6) + 1,
        dropOffs: slice.reduce(function (s, r) { return s + r.dropOffs }, 0),
        missedObligations: slice.reduce(function (s, r) { return s + r.missedObligations }, 0),
        transactionAnomalies: slice.reduce(function (s, r) { return s + r.transactionAnomalies }, 0),
        financialInconsistencies: slice.reduce(function (s, r) { return s + r.financialInconsistencies }, 0)
      })
    }
    return halfYears
  })(),
  'regulator-v2-activity-metrics': {
    activeOrganisations: 4,
    transactionsToday: 1247,
    submissionsThisWeek: 3,
    openInvestigations: 3
  },

  // ------------------------------------------
  // v2 Case Kanban (New | Under Review | Investigation | Enforcement | Closed)
  // ------------------------------------------
  'regulator-v2-kanban-cases': {
    new: [
      { id: 'CASE-2025-004', organisationId: 'PRD003', organisationName: 'South East Packaging Ltd', summary: 'Routine compliance check', createdAt: '2025-04-10' }
    ],
    underReview: [
      { id: 'CASE-2025-001', organisationId: 'PRD001', organisationName: 'Direct Producer Ltd', summary: 'Year-on-year packaging tonnage variance review', assignedTo: 'Regulator User 1', dueDate: '2025-05-15' }
    ],
    investigation: [
      { id: 'CASE-2025-002', organisationId: 'PRD002', organisationName: 'North Region Ltd', summary: 'PRN shortfall and late submission 2024', assignedTo: 'Regulator User 2', dueDate: '2025-04-30' }
    ],
    enforcement: [
      { id: 'CASE-2025-003', organisationId: 'PRD004', organisationName: 'Packaging Solutions UK', summary: 'Missing 2025 submission and unpaid fees', assignedTo: 'Regulator User 1', dueDate: '2025-04-01' }
    ],
    closed: [
      { id: 'CASE-2024-012', organisationId: 'PRD001', organisationName: 'Direct Producer Ltd', summary: 'Resolved – variance explained', closedAt: '2024-11-01' }
    ]
  },

  // ------------------------------------------
  // v2 Organisation Intelligence Profile (extended)
  // ------------------------------------------
  'regulator-v2-organisation-profiles': [
    {
      id: 'PRD001',
      organisationName: 'Direct Producer Ltd',
      companiesHouseNumber: '12345678',
      registrationStatus: 'Registered',
      ownershipStructure: 'Standalone',
      licenses: ['EPR packaging – large producer'],
      complianceStatus: 'Compliant',
      filingHistory: [{ year: 2025, submitted: true }, { year: 2024, submitted: true }],
      outstandingRequirements: [],
      transactionVolumes: { monthlyAvg: 420, trend: 'Stable' },
      riskScore: 45,
      riskCategory: 'Medium',
      riskDrivers: ['Tonnage variance >15%'],
      historicalIncidents: 0,
      caseCount: 1,
      enforcementActions: 0,
      companiesHouseVerified: true,
      lastAudit: '2025-01-15'
    },
    {
      id: 'PRD004',
      organisationName: 'Packaging Solutions UK',
      companiesHouseNumber: '55667788',
      registrationStatus: 'Registered',
      ownershipStructure: 'Group parent',
      licenses: ['EPR packaging – large producer'],
      complianceStatus: 'Non-compliant',
      filingHistory: [{ year: 2025, submitted: false }, { year: 2024, submitted: true }],
      outstandingRequirements: ['2025 packaging data', 'Registration fee', 'Disposal fee'],
      transactionVolumes: { monthlyAvg: 890, trend: 'Declining' },
      riskScore: 92,
      riskCategory: 'High',
      riskDrivers: ['Missing submission', 'Overdue fees', 'Companies House mismatch'],
      historicalIncidents: 1,
      caseCount: 2,
      enforcementActions: 1,
      companiesHouseVerified: false,
      lastAudit: '2024-06-01'
    }
  ],

  // ------------------------------------------
  // v2 Obligations Monitor (calendar, due, late, trends)
  // ------------------------------------------
  'regulator-v2-obligations-due': [
    { organisationId: 'PRD004', organisationName: 'Packaging Solutions UK', type: 'Packaging data', period: '2025', dueDate: '2025-04-01', status: 'Overdue' },
    { organisationId: 'PRD002', organisationName: 'North Region Ltd', type: 'PRN evidence', period: '2025', dueDate: '2025-04-18', status: 'Due' }
  ],
  'regulator-v2-compliance-by-sector': [
    { sector: 'Packaging – large', compliant: 50, total: 4 },
    { sector: 'Packaging – small', compliant: 78, total: 120 }
  ],

  // ------------------------------------------
  // v2 Risk & Analytics (scores, indicators, recommendations)
  // ------------------------------------------
  'regulator-v2-risk-scores': [
    { organisationId: 'PRD001', organisationName: 'Direct Producer Ltd', score: 72, category: 'Medium', indicators: ['Unusual activity spike', 'Repeated missed obligations'] },
    { organisationId: 'PRD002', organisationName: 'North Region Ltd', score: 68, category: 'Medium', indicators: ['Repeated missed obligations'] },
    { organisationId: 'PRD003', organisationName: 'South East Packaging Ltd', score: 85, category: 'High', indicators: ['Missing submission', 'Late filing history'] },
    { organisationId: 'PRD004', organisationName: 'Packaging Solutions UK', score: 92, category: 'High', indicators: ['Missing submission', 'Financial inconsistency'] },
    { organisationId: 'PRD005', organisationName: 'Metro Packaging Co', score: 58, category: 'Medium', indicators: ['Tonnage variance'] },
    { organisationId: 'PRD006', organisationName: 'Greenpak Industries', score: 78, category: 'High', indicators: ['PRN shortfall', 'Overdue fees'] },
    { organisationId: 'PRD007', organisationName: 'Allied Containers Ltd', score: 62, category: 'Medium', indicators: ['Repeated missed obligations'] },
    { organisationId: 'PRD008', organisationName: 'Northern Supply Chain', score: 88, category: 'High', indicators: ['Missing submission', 'Companies House mismatch'] },
    { organisationId: 'PRD009', organisationName: 'Flexipac UK', score: 55, category: 'Medium', indicators: ['Unusual activity spike'] },
    { organisationId: 'PRD010', organisationName: 'EcoWrap Solutions', score: 75, category: 'Medium', indicators: ['Financial inconsistency', 'Late submission'] },
    { organisationId: 'PRD011', organisationName: 'Premier Packaging Group', score: 65, category: 'Medium', indicators: ['Tonnage variance', 'Repeated missed obligations'] },
    { organisationId: 'PRD012', organisationName: 'National Cartons Ltd', score: 82, category: 'High', indicators: ['Missing submission'] },
    { organisationId: 'PRD013', organisationName: 'Valley Producers Co', score: 60, category: 'Medium', indicators: ['PRN shortfall'] },
    { organisationId: 'PRD014', organisationName: 'Coastal Packaging Supplies', score: 90, category: 'High', indicators: ['Missing submission', 'Overdue fees', 'Financial inconsistency'] },
    { organisationId: 'PRD015', organisationName: 'Midland Packaging Ltd', score: 64, category: 'Medium', indicators: ['Late filing history'] },
    { organisationId: 'PRD016', organisationName: 'Swiftbox Distribution', score: 71, category: 'Medium', indicators: ['Unusual activity spike', 'Repeated missed obligations'] },
    { organisationId: 'PRD017', organisationName: 'Heritage Packaging', score: 59, category: 'Medium', indicators: ['Tonnage variance'] },
    { organisationId: 'PRD018', organisationName: 'United Wrap Ltd', score: 79, category: 'High', indicators: ['Missing submission', 'Companies House mismatch'] },
    { organisationId: 'PRD019', organisationName: 'Atlantic Packaging Co', score: 66, category: 'Medium', indicators: ['Repeated missed obligations', 'Late submission'] },
    { organisationId: 'PRD020', organisationName: 'Crown Materials Ltd', score: 84, category: 'High', indicators: ['Financial inconsistency', 'PRN shortfall'] },
    { organisationId: 'PRD021', organisationName: 'Clearview Packaging Ltd', score: 28, category: 'Medium', indicators: [] },
    { organisationId: 'PRD022', organisationName: 'Stable Supplies Co', score: 32, category: 'Medium', indicators: [] },
    { organisationId: 'PRD023', organisationName: 'Compliant Cartons Ltd', score: 35, category: 'Medium', indicators: [] }
  ],

  // ------------------------------------------
  // v2 System Activity (national, sector, org-level)
  // ------------------------------------------
  'regulator-v2-system-activity': {
    totalActiveOrganisations: 124,
    transactionsLast24h: 4521,
    sectorBreakdown: [
      { sector: 'Packaging – large', active: 45, submissionsThisMonth: 38 },
      { sector: 'Packaging – small', active: 79, submissionsThisMonth: 62 }
    ]
  },
  'regulator-v2-activity-trend': [
    { week: 'W1 Apr', transactions: 3200 },
    { week: 'W2 Apr', transactions: 4100 },
    { week: 'W3 Apr', transactions: 3800 },
    { week: 'W4 Apr', transactions: 4521 }
  ],

  // ------------------------------------------
  // v2 Reporting & Performance Insights
  // ------------------------------------------
  'regulator-v2-performance-stats': {
    compliancePerformance: 50,
    enforcementCasesOpened: 3,
    enforcementCasesClosed: 1,
    avgCaseResolutionDays: 42,
    schemeParticipationRate: 94
  },

  // ------------------------------------------
  // v2 Data Governance (lineage, validation, audit)
  // ------------------------------------------
  'regulator-v2-data-sources': [
    { name: 'Organisation submissions', status: 'Active', lastSync: '2025-04-12T08:00:00Z' },
    { name: 'Financial filings', status: 'Active', lastSync: '2025-04-11T23:00:00Z' },
    { name: 'Companies House', status: 'Active', lastSync: '2025-04-12T06:00:00Z' }
  ]
})
