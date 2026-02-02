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
  'approved-person-email': 'jim.wilson@directproducer.co.uk',
  'approved-person-phone': '01234 567890',
  'approved-person-job-title': 'Managing Director',

  // Delegated person
  'delegated-person-first-name': 'Sarah',
  'delegated-person-last-name': 'Thompson',
  'delegated-person-email': 'sarah.thompson@directproducer.co.uk',
  'delegated-person-phone': '91234 567891',
  'delegated-person-job-title': 'Operations Director',

  // Primary contact
  'primary-contact-same-as': 'delegated-person',

  // Secondary contact
  'secondary-contact-same-as': 'not-required',

  // Account management team
  'account-team-first-name': 'Alex',
  'account-team-last-name': 'Kumar',
  'account-team-email': 'alex.kumar@directproducer.co.uk',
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

  // --- Brands ---
  'has-brands': 'yes',
  'brand-name-1': 'DirectPack',
  'brand-type-code-1': 'BN',

  // --- Group Structure ---
  'registration-type-code': 'IN',
  'franchisee-licensee-tenant': 'no',
  'group-change': 'none'

}
