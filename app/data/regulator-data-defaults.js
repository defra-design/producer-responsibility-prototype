/**
 * Regulator service – default data for RPD (Report Packaging Data) regulator views.
 * Used for: cases, submissions, producers, obligations, payments, compliance, reports.
 */

module.exports = {
  // ------------------------------------------
  // Regulator session / UI state
  // ------------------------------------------
  'regulator-active-filters': {},
  'regulator-search-query': '',
  'regulator-report-period': '2025',

  // ------------------------------------------
  // Producers (summary for regulator lists)
  // ------------------------------------------
  'regulator-producers': [
    {
      id: 'PRD001',
      organisationName: 'Direct Producer Ltd',
      companiesHouseNumber: '12345678',
      registrationStatus: 'Registered',
      complianceStatus: 'Compliant',
      lastSubmissionDate: '2025-03-15',
      submissionYear: 2025,
      hasOpenCase: true,
      caseCount: 1,
      approvedPerson: 'Jim Wilson',
      turnoverBand: '£1m–£2m',
      obligationMet: true,
      reportingMet: true,
      feesPaid: true,
      dataAnomalies: ['Year-on-year tonnage variance >15%']
    },
    {
      id: 'PRD002',
      organisationName: 'North Region Ltd',
      companiesHouseNumber: '87654321',
      registrationStatus: 'Registered',
      complianceStatus: 'Under review',
      lastSubmissionDate: '2025-02-28',
      submissionYear: 2025,
      hasOpenCase: true,
      caseCount: 1,
      approvedPerson: 'Jane Smith',
      turnoverBand: '£500k–£1m',
      obligationMet: false,
      reportingMet: true,
      feesPaid: true,
      dataAnomalies: ['PRN shortfall – plastic', 'Late submission 2024']
    },
    {
      id: 'PRD003',
      organisationName: 'South East Packaging Ltd',
      companiesHouseNumber: '11223344',
      registrationStatus: 'Registered',
      complianceStatus: 'Compliant',
      lastSubmissionDate: '2025-01-10',
      submissionYear: 2025,
      hasOpenCase: false,
      caseCount: 0,
      approvedPerson: 'Mike Brown',
      turnoverBand: '£2m–£5m',
      obligationMet: true,
      reportingMet: true,
      feesPaid: true,
      dataAnomalies: []
    },
    {
      id: 'PRD004',
      organisationName: 'Packaging Solutions UK',
      companiesHouseNumber: '55667788',
      registrationStatus: 'Registered',
      complianceStatus: 'Non-compliant',
      lastSubmissionDate: '2024-11-20',
      submissionYear: 2024,
      hasOpenCase: true,
      caseCount: 2,
      approvedPerson: 'Anna Lee',
      turnoverBand: '£5m+',
      obligationMet: false,
      reportingMet: false,
      feesPaid: false,
      dataAnomalies: ['Missing 2025 submission', 'Disposal fee overdue', 'Companies House mismatch']
    }
  ],

  // ------------------------------------------
  // Compliance cases (assign & track)
  // ------------------------------------------
  'regulator-cases': [
    {
      id: 'CASE-2025-001',
      producerId: 'PRD001',
      producerName: 'Direct Producer Ltd',
      type: 'Investigation',
      status: 'Open',
      assignedTo: 'Regulator User 1',
      openedDate: '2025-04-01',
      dueDate: '2025-05-15',
      summary: 'Year-on-year packaging tonnage variance review',
      submissionIds: ['SUB-2025-PRD001-1']
    },
    {
      id: 'CASE-2025-002',
      producerId: 'PRD002',
      producerName: 'North Region Ltd',
      type: 'Compliance',
      status: 'Open',
      assignedTo: 'Regulator User 2',
      openedDate: '2025-03-20',
      dueDate: '2025-04-30',
      summary: 'PRN shortfall and late submission 2024',
      submissionIds: ['SUB-2024-PRD002-1', 'SUB-2025-PRD002-1']
    },
    {
      id: 'CASE-2025-003',
      producerId: 'PRD004',
      producerName: 'Packaging Solutions UK',
      type: 'Enforcement',
      status: 'Open',
      assignedTo: 'Regulator User 1',
      openedDate: '2025-02-10',
      dueDate: '2025-04-01',
      summary: 'Missing 2025 submission and unpaid fees',
      submissionIds: ['SUB-2024-PRD004-1']
    }
  ],

  // ------------------------------------------
  // Submissions (versions, resubmissions, decisions)
  // ------------------------------------------
  'regulator-submissions': [
    {
      id: 'SUB-2025-PRD001-1',
      producerId: 'PRD001',
      producerName: 'Direct Producer Ltd',
      year: 2025,
      version: 1,
      isResubmission: false,
      submittedAt: '2025-03-15T10:30:00Z',
      status: 'Accepted',
      regulatorDecision: 'Accepted',
      regulatorDecisionBy: 'Regulator User 1',
      regulatorDecisionAt: '2025-03-20',
      totalTonnage: 45,
      packagingActivities: ['Supplying', 'Packing or filling']
    },
    {
      id: 'SUB-2024-PRD001-1',
      producerId: 'PRD001',
      producerName: 'Direct Producer Ltd',
      year: 2024,
      version: 1,
      isResubmission: false,
      submittedAt: '2024-03-10T14:00:00Z',
      status: 'Accepted',
      regulatorDecision: 'Accepted',
      totalTonnage: 38,
      packagingActivities: ['Supplying', 'Packing or filling']
    },
    {
      id: 'SUB-2025-PRD002-1',
      producerId: 'PRD002',
      producerName: 'North Region Ltd',
      year: 2025,
      version: 1,
      isResubmission: false,
      submittedAt: '2025-02-28T09:15:00Z',
      status: 'Under review',
      regulatorDecision: null,
      totalTonnage: 22,
      packagingActivities: ['Supplying']
    },
    {
      id: 'SUB-2024-PRD002-1',
      producerId: 'PRD002',
      producerName: 'North Region Ltd',
      year: 2024,
      version: 2,
      isResubmission: true,
      submittedAt: '2024-06-01T11:00:00Z',
      status: 'Accepted',
      regulatorDecision: 'Accepted after resubmission',
      totalTonnage: 20,
      packagingActivities: ['Supplying']
    },
    {
      id: 'SUB-2024-PRD004-1',
      producerId: 'PRD004',
      producerName: 'Packaging Solutions UK',
      year: 2024,
      version: 1,
      isResubmission: false,
      submittedAt: '2024-11-20T16:45:00Z',
      status: 'Accepted',
      regulatorDecision: 'Accepted',
      totalTonnage: 120,
      packagingActivities: ['Supplying', 'Packing or filling', 'Importing']
    }
  ],

  // ------------------------------------------
  // Producer detail: approved persons (Companies House verification)
  // ------------------------------------------
  'regulator-approved-persons': [
    {
      producerId: 'PRD001',
      firstName: 'Jim',
      lastName: 'Wilson',
      email: 'jim@directproducer.co.uk',
      jobTitle: 'Managing Director',
      companiesHouseVerified: true,
      verifiedAt: '2025-01-15'
    },
    {
      producerId: 'PRD002',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@northregion.co.uk',
      jobTitle: 'Director',
      companiesHouseVerified: true,
      verifiedAt: '2024-11-01'
    },
    {
      producerId: 'PRD004',
      firstName: 'Anna',
      lastName: 'Lee',
      email: 'anna@packagingsolutions.co.uk',
      jobTitle: 'CEO',
      companiesHouseVerified: false,
      verifiedAt: null,
      mismatchReason: 'Name differs from Companies House – update requested'
    }
  ],

  // ------------------------------------------
  // Obligations & PRN (recycling evidence)
  // ------------------------------------------
  'regulator-obligations': [
    {
      producerId: 'PRD001',
      year: 2025,
      material: 'Plastic',
      obligationTonnes: 12,
      evidenceTonnes: 12,
      met: true
    },
    {
      producerId: 'PRD001',
      year: 2025,
      material: 'Paper',
      obligationTonnes: 18,
      evidenceTonnes: 18,
      met: true
    },
    {
      producerId: 'PRD002',
      year: 2025,
      material: 'Plastic',
      obligationTonnes: 6,
      evidenceTonnes: 4,
      met: false
    },
    {
      producerId: 'PRD002',
      year: 2025,
      material: 'Paper',
      obligationTonnes: 8,
      evidenceTonnes: 8,
      met: true
    }
  ],

  // ------------------------------------------
  // Payments (registration, disposal, other)
  // ------------------------------------------
  'regulator-payments': [
    { producerId: 'PRD001', type: 'Registration fee', period: '2025', amount: 1234, status: 'Paid', paidAt: '2025-01-20' },
    { producerId: 'PRD001', type: 'Disposal fee', period: '2025', amount: 5600, status: 'Paid', paidAt: '2025-02-28' },
    { producerId: 'PRD002', type: 'Registration fee', period: '2025', amount: 890, status: 'Paid', paidAt: '2025-01-15' },
    { producerId: 'PRD002', type: 'Disposal fee', period: '2025', amount: 2100, status: 'Paid', paidAt: '2025-02-20' },
    { producerId: 'PRD004', type: 'Registration fee', period: '2025', amount: 2450, status: 'Overdue', paidAt: null },
    { producerId: 'PRD004', type: 'Disposal fee', period: '2024', amount: 12000, status: 'Paid', paidAt: '2024-12-01' }
  ],

  // ------------------------------------------
  // Packaging data (for anomaly review & YoY comparison)
  // ------------------------------------------
  'regulator-packaging-data-summary': [
    { producerId: 'PRD001', year: 2024, totalTonnage: 38, materialBreakdown: { plastic: 10, paper: 15, glass: 8, aluminium: 3, steel: 2 } },
    { producerId: 'PRD001', year: 2025, totalTonnage: 45, materialBreakdown: { plastic: 12, paper: 18, glass: 9, aluminium: 4, steel: 2 }, yoyChangePercent: 18.4 },
    { producerId: 'PRD002', year: 2024, totalTonnage: 20, materialBreakdown: { plastic: 6, paper: 8, glass: 4, aluminium: 1, steel: 1 } },
    { producerId: 'PRD002', year: 2025, totalTonnage: 22, materialBreakdown: { plastic: 6, paper: 9, glass: 5, aluminium: 1, steel: 1 }, yoyChangePercent: 10 }
  ],

  // ------------------------------------------
  // Scheme outcomes & reports (for reporting)
  // ------------------------------------------
  'regulator-scheme-stats': {
    totalProducers: 4,
    compliantCount: 2,
    underReviewCount: 1,
    nonCompliantCount: 1,
    openCasesCount: 3,
    submissionsReceived2025: 3,
    submissionsOverdue2025: 1
  }
}
