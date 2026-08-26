module.exports = {

  // ===========================================
  // Re-registration journey defaults
  // ===========================================

  // --- Organisation Details ---
  'organisation-name': 'Direct Producer Ltd',
  'companies-house-number': '12345678',
  'main-activity-sic': 'Non-specialised wholesale trade (46900)',
  'has-trading-name': 'no',
  'home-nation-code': 'EN',
  'turnover': '1500000',
  'total-tonnage': '45',

  // --- People Details ---
  // Validation state (do not show errors by default)
  'people-details-submitted': false,

  // Approved person
  'approved-person-first-name': 'Jim',
  'approved-person-last-name': 'Wilson',
  'approved-person-email': 'jim@directproducer.co.uk',
  'approved-person-phone': '01234 567890',
  'approved-person-job-title': 'Managing Director',

  // Delegated person
  'delegated-person-first-name': 'Sarah',
  'delegated-person-last-name': 'Thompson',
  'delegated-person-email': 'sarah@directproducer.co.uk',
  'delegated-person-phone': '91234 567891',
  'delegated-person-job-title': 'Operations Director',

  // Primary contact
  'primary-contact-same-as': 'delegated-person',

  // Secondary contact
  'secondary-contact-same-as': 'not-required',

  // Account management team
  'account-team-first-name': 'Alex',
  'account-team-last-name': 'Kumar',
  'account-team-email': 'alex@directproducer.co.uk',
  'account-team-permissions': 'manage-and-upload',

  // --- Addresses ---
  // Registered address
  'registered-addr-line-1': '123 Business Park',
  'registered-addr-line-2': 'Unit 4A',
  'registered-addr-city': 'Reading',
  'registered-addr-county': 'Berkshire',
  'registered-addr-postcode': 'RG1 1AA',

  // Address same-as defaults
  'principal-same-as-registered': 'yes',
  'audit-same-as-registered': 'yes',
  'notice-same-as-registered': 'yes',

  // --- Packaging Activities ---
  'packaging-activities': ['Supplying', 'Packing or filling', 'Hiring or loaning'],
  'produce-blank-packaging-flag': 'no',
  'liable-for-disposal-costs-flag': 'no',
  'meet-reporting-requirements-flag': 'yes',

  // --- Report creator v4 defaults (overridden by confirm your business information) ---
  'v4-producer-size': 'large',
  'v4-registered-activities': ['brand', 'marketplace', 'import', 'pack'],

  // --- Brands ---
  'has-brands': 'yes',
  'brand-name-1': 'DirectPack',
  'brand-type-code-1': 'BN',

  // --- Group Structure ---
  'registration-type-code': 'GR',
  'franchisee-licensee-tenant': 'yes',
  'group-change': 'none',

  // --- POM: Subsidiary options (for accessible-autocomplete) ---
  // List of { value: subsidiaryId, label: subsidiaryName } for parent companies
  'pom-subsidiary-options': [
    { value: 'SUB001', label: 'North Region Ltd' },
    { value: 'SUB002', label: 'South East Packaging Ltd' },
    { value: 'SUB003', label: 'Direct Producer Scotland' },
    { value: 'SUB004', label: 'Welsh Distribution Co' },
    { value: 'SUB005', label: 'Midlands Supply Ltd' },
    { value: 'SUB006', label: 'Direct Packaging Solutions Ltd' },
    { value: 'SUB007', label: 'Producer Direct UK' },
    { value: 'SUB008', label: 'Packaging Producer North' },
    { value: 'SUB009', label: 'Direct Producer Midlands' },
    { value: 'SUB010', label: 'Northern Direct Packaging' },
    { value: 'SUB011', label: 'Scottish Producer Direct' },
    { value: 'SUB012', label: 'East Direct Packaging Co' },
    { value: 'SUB013', label: 'West Producer Packaging Ltd' },
    { value: 'SUB014', label: 'Direct Supply Producer' },
    { value: 'SUB015', label: 'Producer Packaging Direct' },
    { value: 'SUB016', label: 'Packaging Direct Services' },
    { value: 'SUB017', label: 'Direct Producer Wales' },
    { value: 'SUB018', label: 'Producer Direct Packaging Co' },
    { value: 'SUB019', label: 'Direct Packaging Group' },
    { value: 'SUB020', label: 'Producer Packaging Solutions' },
    { value: 'SUB021', label: 'Packaging Producer Direct Ltd' },
    { value: 'SUB022', label: 'Direct Producer East' },
    { value: 'SUB023', label: 'Central Direct Packaging' },
    { value: 'SUB024', label: 'Producer Direct Supply' },
    { value: 'SUB025', label: 'Packaging Direct Producer' },
    { value: 'SUB026', label: 'Direct Producer Packaging Ltd' },
    { value: 'SUB027', label: 'Producer Direct Midlands' },
    { value: 'SUB028', label: 'Direct Packaging Producer' },
    { value: 'SUB029', label: 'Producer Packaging UK' },
    { value: 'SUB030', label: 'Packaging Producer Direct' },
    { value: 'SUB031', label: 'Direct Producer North Ltd' },
    { value: 'SUB032', label: 'Southern Direct Packaging' },
    { value: 'SUB033', label: 'Producer Direct Scotland' },
    { value: 'SUB034', label: 'Packaging Direct Co' },
    { value: 'SUB035', label: 'Direct Producer Services' },
    { value: 'SUB036', label: 'Producer Packaging Group' },
    { value: 'SUB037', label: 'Direct Packaging Supply' },
    { value: 'SUB038', label: 'Producer Direct Packaging' },
    { value: 'SUB039', label: 'Packaging Producer UK Ltd' },
    { value: 'SUB040', label: 'Direct Producer Co' },
    { value: 'SUB041', label: 'Producer Direct Solutions' },
    { value: 'SUB042', label: 'Packaging Direct Ltd' },
    { value: 'SUB043', label: 'Direct Packaging UK' },
    { value: 'SUB044', label: 'Producer Packaging Supply' },
    { value: 'SUB045', label: 'Direct Producer Group' },
    { value: 'SUB046', label: 'Packaging Producer Solutions' },
    { value: 'SUB047', label: 'Direct Producer Supply Ltd' },
    { value: 'SUB048', label: 'Producer Direct Group' },
    { value: 'SUB049', label: 'Packaging Direct Producer Co' },
    { value: 'SUB050', label: 'Direct Packaging Producer Ltd' },
    { value: 'SUB051', label: 'Producer Packaging Direct Ltd' },
    { value: 'SUB052', label: 'Direct Producer Packaging' },
    { value: 'SUB053', label: 'Packaging Producer Supply' },
    { value: 'SUB054', label: 'Direct Packaging Direct' },
    { value: 'SUB055', label: 'Producer Direct Producer Ltd' },
    { value: 'SUB056', label: 'Producer North Ltd' },
    { value: 'SUB057', label: 'Producer Scotland Co' },
    { value: 'SUB058', label: 'Producer Wales Packaging' },
    { value: 'SUB059', label: 'Producer Solutions UK' },
    { value: 'SUB060', label: 'Producer Supply Group' },
    { value: 'SUB061', label: 'Producer Services Ltd' },
    { value: 'SUB062', label: 'Producer Midlands Direct' },
    { value: 'SUB063', label: 'Producer East Packaging' },
    { value: 'SUB064', label: 'Producer West Ltd' },
    { value: 'SUB065', label: 'Producer Central Co' },
    { value: 'SUB066', label: 'Producer Southern Packaging' },
    { value: 'SUB067', label: 'Producer Northern Direct' },
    { value: 'SUB068', label: 'Producer UK Group' },
    { value: 'SUB069', label: 'Producer Packaging North' },
    { value: 'SUB070', label: 'Producer Direct Wales' },
    { value: 'SUB071', label: 'Producer Co Scotland' },
    { value: 'SUB072', label: 'Producer Ltd Midlands' },
    { value: 'SUB073', label: 'Producer Group Solutions' },
    { value: 'SUB074', label: 'Producer Supply Packaging' },
    { value: 'SUB075', label: 'Producer Services Direct' }
  ]

}
