const path = require('path')
const fs = require('fs')
const version = '3r'
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

// Regulator service (RPD – assign/track cases, submissions, producers, obligations, payments, reports)
router.use('/regulator/v2', require('./regulator-v2.js'))
router.use('/regulator', require('./regulator.js'))

// Recycling obligations dashboard (targets by material, progress, PRN/PERN)
router.get('/obligations', function (request, response) {
  response.render('3r/obligations/index')
})

// Recycling obligations – compliance certificate in first tab (v2 layout)
router.get('/obligations/v2', function (request, response) {
  response.render('3r/obligations/index-v2')
})

// ========================================
// GOV.UK sign-in flow (Defra account → One Login → Enter password → circular-economy)
// ========================================

function setGovukEntryFromQuery(request) {
  if (request.query.entry === 'defra-account') {
    request.session.data['govuk-sign-in-entry'] = 'defra-account'
  }
}

router.post('/govuk/defra-account-start', function (request, response) {
  request.session.data['govuk-sign-in-entry'] = 'defra-account'
  return response.redirect(`/${version}/govuk/sign-in?entry=defra-account`)
})

router.get('/govuk/sign-in', function (request, response) {
  if (request.query.entry === 'defra-account') {
    request.session.data['govuk-sign-in-entry'] = 'defra-account'
  }
  return response.render('3r/govuk/sign-in')
})

router.get('/govuk/one-login', function (request, response) {
  setGovukEntryFromQuery(request)
  return response.render('3r/govuk/one-login')
})

router.get('/govuk/enter-email', function (request, response) {
  setGovukEntryFromQuery(request)
  return response.render('3r/govuk/enter-email')
})

router.get('/govuk/enter-password', function (request, response) {
  setGovukEntryFromQuery(request)
  if (request.query.email) {
    request.session.data.email = String(request.query.email).trim()
  }
  return response.render('3r/govuk/enter-password')
})

router.post('/govuk/sign-in-answer', function (request, response) {
  if (request.query.entry === 'defra-account') {
    request.session.data['govuk-sign-in-entry'] = 'defra-account'
  }
  var referer = request.get('referer') || ''
  if (referer.includes('/govuk/sign-in?entry=defra-account')) {
    request.session.data['govuk-sign-in-entry'] = 'defra-account'
  }
  var signInMethod = request.body['sign-in-method']
  if (signInMethod === 'one-login') {
    if (request.session.data['govuk-sign-in-entry'] === 'defra-account') {
      return response.redirect(`/${version}/govuk/one-login?entry=defra-account`)
    }
    return response.redirect(`/${version}/govuk/one-login`)
  }
  if (signInMethod === 'government-gateway' || signInMethod === 'local-authority') {
    // Prototype: send other methods to One Login page for demo
    if (request.session.data['govuk-sign-in-entry'] === 'defra-account') {
      return response.redirect(`/${version}/govuk/one-login?entry=defra-account`)
    }
    return response.redirect(`/${version}/govuk/one-login`)
  }
  if (request.session.data['govuk-sign-in-entry'] === 'defra-account') {
    return response.redirect(`/${version}/govuk/sign-in?entry=defra-account`)
  }
  return response.redirect(`/${version}/govuk/sign-in`)
})

router.post('/govuk/enter-password-answer', function (request, response) {
  var referer = request.get('referer') || ''
  var entry = request.body['entry'] || request.query.entry
  if (entry === 'defra-account' || referer.includes('entry=defra-account')) {
    request.session.data['govuk-sign-in-entry'] = 'defra-account'
  }
  if (request.session.data['govuk-sign-in-entry'] === 'defra-account') {
    return response.redirect(`/${version}/enrolment/fast/check-registration-answers`)
  }
  return response.redirect(`/${version}/circular-economy`)
})

// ========================================
// Prototype Settings Routes
// ========================================

// Save error validation setting to session
router.post('/prototype-settings/error-validation', function(request, response) {
    var errorValidation = request.body.errorValidation
    request.session.data['errorValidation'] = errorValidation
    return response.json({ success: true, errorValidation: errorValidation })
})

// Helper function to check if validation is enabled
function isValidationEnabled(request) {
    return request.session.data['errorValidation'] === 'on'
}

// ========================================
// Check Registration Flow Routes (v1)
// ========================================

// UK Established question
router.post('/check-registration/v1/uk-established-answer', function(request, response) {
    var ukEstablished = request.session.data['uk-established']
    
    if (ukEstablished === "no") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-not-uk`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/charity-status`)
})

// Charity Status question
router.post('/check-registration/v1/charity-status-answer', function(request, response) {
    var charityStatus = request.session.data['charity-status']
    
    if (charityStatus === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-charity`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/insolvency`)
})

// Insolvency question
router.post('/check-registration/v1/insolvency-answer', function(request, response) {
    var insolvency = request.session.data['insolvency']
    
    if (insolvency === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-insolvent`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/annual-turnover`)
})

// Annual Turnover question
router.post('/check-registration/v1/annual-turnover-answer', function(request, response) {
    var annualTurnover = request.session.data['annual-turnover']
    
    // Store turnover category for later threshold calculation
    request.session.data['turnover-category'] = annualTurnover
    
    if (annualTurnover === "under-1m") {
        // Below turnover threshold - but could still be obligated via group
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/packaging-tonnage`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/packaging-tonnage`)
})

// Packaging Tonnage question
router.post('/check-registration/v1/packaging-tonnage-answer', function(request, response) {
    var packagingTonnage = request.session.data['packaging-tonnage']
    var annualTurnover = request.session.data['annual-turnover']
    
    // Check if below both thresholds (before checking group membership)
    if (annualTurnover === "under-1m" && packagingTonnage === "under-25t") {
        // Below both thresholds - check if part of a group
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/corporate-group`)
    }
    
    // Check if below either threshold individually
    if (annualTurnover === "under-1m" || packagingTonnage === "under-25t") {
        // Below one threshold - check if part of a group
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/corporate-group`)
    }
    
    // Meets threshold - continue to check packaging activities
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/packaging-activities`)
})

// Packaging Activities question
router.post('/check-registration/v1/packaging-activities-answer', function(request, response) {
    var packagingActivities = request.session.data['packaging-activities']
    
    // Check if no activities selected or 'none' selected
    if (!packagingActivities || packagingActivities.includes('none')) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-no-activities`)
    }
    
    // Has activities - check online marketplace status
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/online-marketplace`)
})

// Online Marketplace question
router.post('/check-registration/v1/online-marketplace-answer', function(request, response) {
    var onlineMarketplace = request.session.data['online-marketplace']
    var annualTurnover = request.session.data['annual-turnover']
    var packagingTonnage = request.session.data['packaging-tonnage']
    
    // Store OMP status
    request.session.data['is-omp'] = (onlineMarketplace === "yes")
    
    // Check corporate group membership
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/corporate-group`)
})

// Corporate Group question
router.post('/check-registration/v1/corporate-group-answer', function(request, response) {
    var corporateGroup = request.session.data['corporate-group']
    
    if (corporateGroup === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/group-threshold`)
    }
    
    // Not in a group or not sure - determine result based on individual thresholds
    var annualTurnover = request.session.data['annual-turnover']
    var packagingTonnage = request.session.data['packaging-tonnage']
    var packagingActivities = request.session.data['packaging-activities']
    var isOmp = request.session.data['is-omp']
    
    // If OMP, show OMP result
    if (isOmp) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-online-marketplace`)
    }
    
    // Check if no activities or below thresholds
    if (!packagingActivities || packagingActivities.includes('none')) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-no-activities`)
    }
    
    // Below threshold check
    if (annualTurnover === "under-1m" || packagingTonnage === "under-25t") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-below-threshold`)
    }
    
    // Large producer: £2m+ turnover AND 50t+ packaging
    if (annualTurnover === "2m-plus" && packagingTonnage === "50t-plus") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-large-producer`)
    }
    
    // Small producer: meets minimum thresholds but not large producer thresholds
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-small-producer`)
})

// Group Threshold question
router.post('/check-registration/v1/group-threshold-answer', function(request, response) {
    var groupThreshold = request.session.data['group-threshold']
    
    if (groupThreshold === "does-not-meet") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-below-threshold`)
    }
    
    if (groupThreshold === "not-checked") {
        // Needs to check - for now, continue to packaging activities
        var packagingActivities = request.session.data['packaging-activities']
        if (!packagingActivities) {
            return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/packaging-activities`)
        }
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/reporting-arrangement`)
    }
    
    // Group meets threshold - check registration arrangement
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/reporting-arrangement`)
})

// Reporting Arrangement question
router.post('/check-registration/v1/reporting-arrangement-answer', function(request, response) {
    var groupThreshold = request.session.data['group-threshold']
    var isOmp = request.session.data['is-omp']
    
    // If OMP, show OMP result
    if (isOmp) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-online-marketplace`)
    }
    
    // Determine producer size based on group threshold
    if (groupThreshold === "meets-large") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-large-producer`)
    }
    
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v1/result-small-producer`)
})

// ========================================
// Check Registration Flow Routes (v2)
// ========================================

// UK Established question (v2 - first question after start)
router.post('/check-registration/v2/uk-established-answer', function(request, response) {
    var ukNation = request.session.data['uk-nation']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !ukNation) {
        request.session.data['error-uk-nation'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/uk-established`)
    }
    
    // Clear any previous error
    request.session.data['error-uk-nation'] = false
    
    if (ukNation === "outside-uk") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-not-uk`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/packaging-activities`)
})

// Packaging Activities question (v2)
router.post('/check-registration/v2/packaging-activities-answer', function(request, response) {
    var packagingActivities = request.session.data['packaging-activities']
    
    // Validation: check if at least one selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && (!packagingActivities || packagingActivities.length === 0)) {
        request.session.data['error-packaging-activities'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/packaging-activities`)
    }
    
    // Clear any previous error
    request.session.data['error-packaging-activities'] = false
    
    // Store OMP status based on checkbox selection
    request.session.data['is-omp'] = (packagingActivities && packagingActivities.includes('online-marketplace'))
    
    // Check if 'none' selected - go to no activities result
    if (packagingActivities && packagingActivities.includes('none')) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-no-activities`)
    }
    
    // Has activities - continue to charity-status
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/charity-status`)
})

// Charity Status question (v2)
router.post('/check-registration/v2/charity-status-answer', function(request, response) {
    var charityStatus = request.session.data['charity-status']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !charityStatus) {
        request.session.data['error-charity-status'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/charity-status`)
    }
    
    // Clear any previous error
    request.session.data['error-charity-status'] = false
    
    if (charityStatus === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-charity`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/insolvency`)
})

// Insolvency question (v2)
router.post('/check-registration/v2/insolvency-answer', function(request, response) {
    var insolvency = request.session.data['insolvency']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !insolvency) {
        request.session.data['error-insolvency'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/insolvency`)
    }
    
    // Clear any previous error
    request.session.data['error-insolvency'] = false
    
    if (insolvency === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-insolvent`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/annual-turnover`)
})

// Annual Turnover question (v2)
router.post('/check-registration/v2/annual-turnover-answer', function(request, response) {
    var annualTurnover = request.session.data['annual-turnover']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !annualTurnover) {
        request.session.data['error-annual-turnover'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/annual-turnover`)
    }
    
    // Clear any previous error
    request.session.data['error-annual-turnover'] = false
    
    // Store turnover category for later threshold calculation
    request.session.data['turnover-category'] = annualTurnover
    
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/packaging-tonnage`)
})

// Packaging Tonnage question (v2)
router.post('/check-registration/v2/packaging-tonnage-answer', function(request, response) {
    var packagingTonnage = request.session.data['packaging-tonnage']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !packagingTonnage) {
        request.session.data['error-packaging-tonnage'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/packaging-tonnage`)
    }
    
    // Clear any previous error
    request.session.data['error-packaging-tonnage'] = false
    
    var annualTurnover = request.session.data['annual-turnover']
    
    // Large producer: £2m+ turnover AND 50t+ packaging - skip group questions
    if (annualTurnover === "2m-plus" && packagingTonnage === "50t-plus") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-large-producer`)
    }
    
    // Otherwise continue to corporate group
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/corporate-group`)
})

// Corporate Group question (v2)
router.post('/check-registration/v2/corporate-group-answer', function(request, response) {
    var corporateGroup = request.session.data['corporate-group']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !corporateGroup) {
        request.session.data['error-corporate-group'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/corporate-group`)
    }
    
    // Clear any previous error
    request.session.data['error-corporate-group'] = false
    
    if (corporateGroup === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/group-threshold`)
    }
    
    // Not in a group or not sure - determine result based on individual thresholds
    var annualTurnover = request.session.data['annual-turnover']
    var packagingTonnage = request.session.data['packaging-tonnage']
    var isOmp = request.session.data['is-omp']
    
    // If OMP, show OMP result
    if (isOmp) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-online-marketplace`)
    }
    
    // Below threshold check
    if (annualTurnover === "under-1m" || packagingTonnage === "under-25t") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-below-threshold`)
    }
    
    // Large producer: £2m+ turnover AND 50t+ packaging
    if (annualTurnover === "2m-plus" && packagingTonnage === "50t-plus") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-large-producer`)
    }
    
    // Small producer: meets minimum thresholds but not large producer thresholds
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-small-producer`)
})

// Group Threshold question (v2) - goes directly to results, no reporting-arrangement
router.post('/check-registration/v2/group-threshold-answer', function(request, response) {
    var groupThreshold = request.session.data['group-threshold']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !groupThreshold) {
        request.session.data['error-group-threshold'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/group-threshold`)
    }
    
    // Clear any previous error
    request.session.data['error-group-threshold'] = false
    
    var isOmp = request.session.data['is-omp']
    
    if (groupThreshold === "does-not-meet") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-below-threshold`)
    }
    
    // If OMP, show OMP result
    if (isOmp) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-online-marketplace`)
    }
    
    // Determine producer size based on group threshold
    if (groupThreshold === "meets-large") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-large-producer`)
    }
    
    // Small producer (including not-checked - they need to check but assume small for now)
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v2/result-small-producer`)
})

// ========================================
// Check Registration Flow Routes (v3)
// ========================================

// UK Established question (v3 - first question after start)
router.post('/check-registration/v3/uk-established-answer', function(request, response) {
    var ukNation = request.session.data['uk-nation']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !ukNation) {
        request.session.data['error-uk-nation'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/uk-established`)
    }
    
    // Clear any previous error
    request.session.data['error-uk-nation'] = false
    
    if (ukNation === "outside-uk") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-not-uk`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/packaging-activities`)
})

// Packaging Activities question (v3)
router.post('/check-registration/v3/packaging-activities-answer', function(request, response) {
    var packagingActivities = request.session.data['packaging-activities']
    
    // Validation: check if at least one selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && (!packagingActivities || packagingActivities.length === 0)) {
        request.session.data['error-packaging-activities'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/packaging-activities`)
    }
    
    // Clear any previous error
    request.session.data['error-packaging-activities'] = false
    
    // Store OMP status based on checkbox selection
    request.session.data['is-omp'] = (packagingActivities && packagingActivities.includes('online-marketplace'))
    
    // Check if 'none' selected - go to no activities result
    if (packagingActivities && packagingActivities.includes('none')) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-no-activities`)
    }
    
    // Has activities - continue to charity-status
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/charity-status`)
})

// Charity Status question (v3)
router.post('/check-registration/v3/charity-status-answer', function(request, response) {
    var charityStatus = request.session.data['charity-status']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !charityStatus) {
        request.session.data['error-charity-status'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/charity-status`)
    }
    
    // Clear any previous error
    request.session.data['error-charity-status'] = false
    
    if (charityStatus === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-charity`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/insolvency`)
})

// Insolvency question (v3)
router.post('/check-registration/v3/insolvency-answer', function(request, response) {
    var insolvency = request.session.data['insolvency']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !insolvency) {
        request.session.data['error-insolvency'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/insolvency`)
    }
    
    // Clear any previous error
    request.session.data['error-insolvency'] = false
    
    if (insolvency === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-insolvent`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/annual-turnover`)
})

// Annual Turnover question (v3)
router.post('/check-registration/v3/annual-turnover-answer', function(request, response) {
    var annualTurnover = request.session.data['annual-turnover']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !annualTurnover) {
        request.session.data['error-annual-turnover'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/annual-turnover`)
    }
    
    // Clear any previous error
    request.session.data['error-annual-turnover'] = false
    
    // Store turnover category for later threshold calculation
    request.session.data['turnover-category'] = annualTurnover
    
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/packaging-tonnage`)
})

// Packaging Tonnage question (v3)
router.post('/check-registration/v3/packaging-tonnage-answer', function(request, response) {
    var packagingTonnage = request.session.data['packaging-tonnage']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !packagingTonnage) {
        request.session.data['error-packaging-tonnage'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/packaging-tonnage`)
    }
    
    // Clear any previous error
    request.session.data['error-packaging-tonnage'] = false
    
    var annualTurnover = request.session.data['annual-turnover']
    var isOmp = request.session.data['is-omp']
    
    // Large producer: £2m+ turnover AND 50t+ packaging - skip group questions
    if (annualTurnover === "2m-plus" && packagingTonnage === "50t-plus") {
        // If OMP, show OMP result page (which includes large producer conditional content)
        if (isOmp) {
            return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-online-marketplace`)
        }
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-large-producer`)
    }
    
    // Otherwise continue to corporate group
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/corporate-group`)
})

// Corporate Group question (v3)
router.post('/check-registration/v3/corporate-group-answer', function(request, response) {
    var corporateGroup = request.session.data['corporate-group']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !corporateGroup) {
        request.session.data['error-corporate-group'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/corporate-group`)
    }
    
    // Clear any previous error
    request.session.data['error-corporate-group'] = false
    
    if (corporateGroup === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/group-threshold`)
    }
    
    // Not in a group or not sure - determine result based on individual thresholds
    var annualTurnover = request.session.data['annual-turnover']
    var packagingTonnage = request.session.data['packaging-tonnage']
    var isOmp = request.session.data['is-omp']
    
    // If OMP, show OMP result
    if (isOmp) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-online-marketplace`)
    }
    
    // Below threshold check
    if (annualTurnover === "under-1m" || packagingTonnage === "under-25t") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-below-threshold`)
    }
    
    // Large producer: £2m+ turnover AND 50t+ packaging
    if (annualTurnover === "2m-plus" && packagingTonnage === "50t-plus") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-large-producer`)
    }
    
    // Small producer: meets minimum thresholds but not large producer thresholds
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-small-producer`)
})

// Group Threshold question (v3) - goes directly to results, no reporting-arrangement
router.post('/check-registration/v3/group-threshold-answer', function(request, response) {
    var groupThreshold = request.session.data['group-threshold']
    
    // Validation: check if a selection was made (only if validation is enabled)
    if (isValidationEnabled(request) && !groupThreshold) {
        request.session.data['error-group-threshold'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/group-threshold`)
    }
    
    // Clear any previous error
    request.session.data['error-group-threshold'] = false
    
    var isOmp = request.session.data['is-omp']
    
    if (groupThreshold === "does-not-meet") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-below-threshold`)
    }
    
    // If OMP, show OMP result
    if (isOmp) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-online-marketplace`)
    }
    
    // Determine producer size based on group threshold
    if (groupThreshold === "meets-large") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-large-producer`)
    }
    
    // Small producer (including not-checked - they need to check but assume small for now)
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v3/result-small-producer`)
})

// ========================================
// Check Registration Flow Routes (v4)
// ========================================

// UK Established question (v4 - first question after start)
router.post('/check-registration/v4/uk-established-answer', function(request, response) {
    var ukNation = request.session.data['uk-nation']

    if (isValidationEnabled(request) && !ukNation) {
        request.session.data['error-uk-nation'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/uk-established`)
    }

    request.session.data['error-uk-nation'] = false

    if (ukNation === "outside-uk") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-not-uk`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/packaging-activities`)
})

// Packaging Activities question (v4)
router.post('/check-registration/v4/packaging-activities-answer', function(request, response) {
    var packagingActivities = request.session.data['packaging-activities']

    if (isValidationEnabled(request) && (!packagingActivities || packagingActivities.length === 0)) {
        request.session.data['error-packaging-activities'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/packaging-activities`)
    }

    request.session.data['error-packaging-activities'] = false
    request.session.data['is-omp'] = (packagingActivities && packagingActivities.includes('online-marketplace'))

    if (packagingActivities && packagingActivities.includes('none')) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-no-activities`)
    }

    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/charity-status`)
})

// Charity Status question (v4)
router.post('/check-registration/v4/charity-status-answer', function(request, response) {
    var charityStatus = request.session.data['charity-status']

    if (isValidationEnabled(request) && !charityStatus) {
        request.session.data['error-charity-status'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/charity-status`)
    }

    request.session.data['error-charity-status'] = false

    if (charityStatus === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-charity`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/insolvency`)
})

// Insolvency question (v4)
router.post('/check-registration/v4/insolvency-answer', function(request, response) {
    var insolvency = request.session.data['insolvency']

    if (isValidationEnabled(request) && !insolvency) {
        request.session.data['error-insolvency'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/insolvency`)
    }

    request.session.data['error-insolvency'] = false

    if (insolvency === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-insolvent`)
    }
    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/annual-turnover`)
})

// Annual Turnover question (v4)
router.post('/check-registration/v4/annual-turnover-answer', function(request, response) {
    var annualTurnover = request.session.data['annual-turnover']

    if (isValidationEnabled(request) && !annualTurnover) {
        request.session.data['error-annual-turnover'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/annual-turnover`)
    }

    request.session.data['error-annual-turnover'] = false
    request.session.data['turnover-category'] = annualTurnover

    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/packaging-tonnage`)
})

// Packaging Tonnage question (v4)
router.post('/check-registration/v4/packaging-tonnage-answer', function(request, response) {
    var packagingTonnage = request.session.data['packaging-tonnage']

    if (isValidationEnabled(request) && !packagingTonnage) {
        request.session.data['error-packaging-tonnage'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/packaging-tonnage`)
    }

    request.session.data['error-packaging-tonnage'] = false

    var annualTurnover = request.session.data['annual-turnover']
    var isOmp = request.session.data['is-omp']

    if (annualTurnover === "2m-plus" && packagingTonnage === "50t-plus") {
        if (isOmp) {
            return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-online-marketplace`)
        }
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-large-producer`)
    }

    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/corporate-group`)
})

// Corporate Group question (v4)
router.post('/check-registration/v4/corporate-group-answer', function(request, response) {
    var corporateGroup = request.session.data['corporate-group']

    if (isValidationEnabled(request) && !corporateGroup) {
        request.session.data['error-corporate-group'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/corporate-group`)
    }

    request.session.data['error-corporate-group'] = false

    if (corporateGroup === "yes") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/group-threshold`)
    }

    var annualTurnover = request.session.data['annual-turnover']
    var packagingTonnage = request.session.data['packaging-tonnage']
    var isOmp = request.session.data['is-omp']

    if (isOmp) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-online-marketplace`)
    }

    if (annualTurnover === "under-1m" || packagingTonnage === "under-25t") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-below-threshold`)
    }

    if (annualTurnover === "2m-plus" && packagingTonnage === "50t-plus") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-large-producer`)
    }

    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-small-producer`)
})

// Group Threshold question (v4)
router.post('/check-registration/v4/group-threshold-answer', function(request, response) {
    var groupThreshold = request.session.data['group-threshold']

    if (isValidationEnabled(request) && !groupThreshold) {
        request.session.data['error-group-threshold'] = true
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/group-threshold`)
    }

    request.session.data['error-group-threshold'] = false

    var isOmp = request.session.data['is-omp']

    if (groupThreshold === "does-not-meet") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-below-threshold`)
    }

    if (isOmp) {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-online-marketplace`)
    }

    if (groupThreshold === "meets-large") {
        return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-large-producer`)
    }

    return response.redirect(`/${version}/check-if-my-business-needs-to-register-for-epr/v4/result-small-producer`)
})

// ========================================
// Re-registration Flow Routes
// ========================================

// People details - validate approved person selection
router.post('/registration/re-registration/people-details', function(request, response) {
    // Mark form as submitted (for showing validation errors)
    request.session.data['people-details-submitted'] = true
    
    var approvedPersonSelect = request.session.data['approved-person-select']
    
    // If no approved person selected, stay on page and show error
    if (!approvedPersonSelect) {
        return response.redirect(`/${version}/registration/re-registration/people-details`)
    }
    
    // Valid selection - continue to people-details-2
    return response.redirect(`/${version}/registration/re-registration/people-details-2`)
})

// ========================================
// Enrolment Flow Routes
// ========================================

// Fast enrolment: confirm answers from "check if you need to register" (v3 session keys), then skip duplicate questions
router.post('/enrolment/fast/check-registration-answers-answer', function (request, response) {
  var charityStatus = request.session.data['charity-status']
  request.session.data['enrolment-check-registration-answers-confirmed'] = true
  if (charityStatus === 'yes' || charityStatus === 'no') {
    request.session.data['registered-charity'] = charityStatus
  }
  if (charityStatus === 'yes') {
    return response.redirect(`/${version}/enrolment/charity-not-required`)
  }
  if (charityStatus === 'no') {
    return response.redirect(`/${version}/enrolment/companies-house`)
  }
  return response.redirect(`/${version}/enrolment/registered-charity`)
})

// Handle registered charity branching
router.post('/enrolment/registered-charity-answer', function(request, response) {
    var registeredCharity = request.session.data['registered-charity']
    
    if (registeredCharity === "yes") {
        // Charities don't need to register - show blocker page
        return response.redirect(`/${version}/enrolment/charity-not-required`)
    }
    // Not a charity - continue to Companies House question
    return response.redirect(`/${version}/enrolment/companies-house`)
})

// Handle Companies House branching
router.post('/enrolment/companies-house-answer', function(request, response) {
    var companiesHouse = request.session.data['companies-house']
    
    if (companiesHouse === "yes") {
        // Registered with Companies House - go to confirm details (number entered via conditional reveal)
        return response.redirect(`/${version}/enrolment/confirm-details`)
    }
    // Not registered with Companies House - go to organisation type
    return response.redirect(`/${version}/enrolment/organisation-type`)
})

// Handle role branching (for Companies House registered users)
router.post('/enrolment/role-answer', function(request, response) {
    var role = request.session.data['role']
    
    if (role === "none") {
        // User is not a director/secretary/partner/member - show blocker page
        return response.redirect(`/${version}/enrolment/cannot-create-account`)
    }
    // Director or Company secretary - continue to telephone page
    return response.redirect(`/${version}/enrolment/telephone`)
})

// Handle compliance scheme branching
router.post('/enrolment/compliance-scheme-answer', function(request, response) {
    var usingComplianceScheme = request.session.data['using-compliance-scheme']
    
    if (usingComplianceScheme === "yes") {
        return response.redirect(`/${version}/enrolment/compliance-scheme-name`)
    }
    // If no, go directly to dashboard (user submits own data)
    return response.redirect(`/${version}/dashboard`)
})

router.post('/enrolment/declaration-answer', function (request, response) {
  return response.redirect(`/${version}/dashboard-producer-new`)
})

// ========================================
// Check Packaging Reporting Flow Routes (v1)
// ========================================

// Step 1: Producer Status
router.post('/check-packaging-reporting/v1/producer-status-answer', function(request, response) {
    var producerStatus = request.session.data['producer-status']
    
    if (producerStatus === "small") {
        // Small producers have simplified reporting - show result
        return response.redirect(`/${version}/check-packaging-reporting/v1/result-small-producer`)
    }
    // Large producers need more detailed assessment
    return response.redirect(`/${version}/check-packaging-reporting/v1/packaging-class`)
})

// Step 2: Packaging Class
router.post('/check-packaging-reporting/v1/packaging-class-answer', function(request, response) {
    var packagingClass = request.session.data['packaging-class']
    
    if (packagingClass === "secondary-tertiary") {
        // Secondary/Tertiary is always non-household
        return response.redirect(`/${version}/check-packaging-reporting/v1/result-non-household`)
    }
    // Primary/Shipment packaging needs further assessment
    return response.redirect(`/${version}/check-packaging-reporting/v1/supplied-to-business`)
})

// Step 3: Supplied to Business
router.post('/check-packaging-reporting/v1/supplied-to-business-answer', function(request, response) {
    var suppliedToBusiness = request.session.data['supplied-to-business']
    
    if (suppliedToBusiness === "no") {
        // Not supplied to business = Household
        return response.redirect(`/${version}/check-packaging-reporting/v1/result-household`)
    }
    // Supplied to business - check if end user
    return response.redirect(`/${version}/check-packaging-reporting/v1/end-user`)
})

// Step 3: End User
router.post('/check-packaging-reporting/v1/end-user-answer', function(request, response) {
    var isEndUser = request.session.data['is-end-user']
    
    if (isEndUser === "yes") {
        // Is end user - check for evidence
        return response.redirect(`/${version}/check-packaging-reporting/v1/evidence-end-user`)
    }
    // Supplies onwards - check if designed for business
    return response.redirect(`/${version}/check-packaging-reporting/v1/designed-for-business`)
})

// Step 3: Evidence End User
router.post('/check-packaging-reporting/v1/evidence-end-user-answer', function(request, response) {
    var hasEvidence = request.session.data['has-end-user-evidence']
    
    if (hasEvidence === "yes") {
        // Has evidence - Non-household
        return response.redirect(`/${version}/check-packaging-reporting/v1/result-non-household`)
    }
    // No evidence - Household
    return response.redirect(`/${version}/check-packaging-reporting/v1/result-household`)
})

// Step 3: Designed for Business
router.post('/check-packaging-reporting/v1/designed-for-business-answer', function(request, response) {
    var designedForBusiness = request.session.data['designed-for-business']
    
    if (designedForBusiness === "no") {
        // Could be used by consumers - Household
        return response.redirect(`/${version}/check-packaging-reporting/v1/result-household`)
    }
    // Designed only for business - check disposal
    return response.redirect(`/${version}/check-packaging-reporting/v1/disposed-household`)
})

// Step 3: Disposed in Household
router.post('/check-packaging-reporting/v1/disposed-household-answer', function(request, response) {
    var disposedHousehold = request.session.data['disposed-household']
    
    if (disposedHousehold === "yes") {
        // Likely to end up in household/public bin - Household
        return response.redirect(`/${version}/check-packaging-reporting/v1/result-household`)
    }
    // Not likely - check for evidence
    return response.redirect(`/${version}/check-packaging-reporting/v1/evidence-disposal`)
})

// Step 3: Evidence Disposal
router.post('/check-packaging-reporting/v1/evidence-disposal-answer', function(request, response) {
    var hasEvidence = request.session.data['has-disposal-evidence']
    
    if (hasEvidence === "yes") {
        // Has evidence - Non-household
        return response.redirect(`/${version}/check-packaging-reporting/v1/result-non-household`)
    }
    // No evidence - Household
    return response.redirect(`/${version}/check-packaging-reporting/v1/result-household`)
})

// Step 4: Public Bins
router.post('/check-packaging-reporting/v1/public-bins-answer', function(request, response) {
    // Continue to drinks container question
    return response.redirect(`/${version}/check-packaging-reporting/v1/drinks-container`)
})

// Step 4: Drinks Container
router.post('/check-packaging-reporting/v1/drinks-container-answer', function(request, response) {
    // Continue to reusable question
    return response.redirect(`/${version}/check-packaging-reporting/v1/reusable`)
})

// Step 4: Reusable
router.post('/check-packaging-reporting/v1/reusable-answer', function(request, response) {
    // Continue to self-managed question
    return response.redirect(`/${version}/check-packaging-reporting/v1/self-managed`)
})

// Step 4: Self-managed
router.post('/check-packaging-reporting/v1/self-managed-answer', function(request, response) {
    // Show final summary
    return response.redirect(`/${version}/check-packaging-reporting/v1/result-summary`)
})

// ========================================
// Check Packaging Reporting Flow Routes (v2)
// ========================================

// Decision tree page: reload with ?tab= so only one Mermaid diagram is rendered (avoids syntax error when switching tabs)
router.get('/check-packaging-reporting/v2/decision-tree', function(request, response) {
    var tab = request.query.tab
    if (tab !== 'small' && tab !== 'large') {
        tab = 'full'
    }
    response.locals.tab = tab
    response.render('3r/check-packaging-reporting/v2/decision-tree')
})

// Part 1: Producer Status
router.post('/check-packaging-reporting/v2/producer-status-answer', function(request, response) {
    // Always continue to packaging activity
    return response.redirect(`/${version}/check-packaging-reporting/v2/packaging-activity`)
})

// Part 2: Packaging Activity
router.post('/check-packaging-reporting/v2/packaging-activity-answer', function(request, response) {
    // Always continue to packaging class
    return response.redirect(`/${version}/check-packaging-reporting/v2/packaging-class`)
})

// Part 3: Packaging Class
router.post('/check-packaging-reporting/v2/packaging-class-answer', function(request, response) {
    var producerStatus = request.session.data['producer-status']
    var packagingClass = request.session.data['packaging-class']
    
    if (producerStatus === 'large') {
        // Large producers need to determine packaging type (Part 4)
        // Secondary and tertiary are automatically non-household
        if (packagingClass === 'secondary' || packagingClass === 'tertiary') {
            request.session.data['packaging-type-result'] = 'non-household'
            return response.redirect(`/${version}/check-packaging-reporting/v2/public-bins`)
        }
        // Primary and shipment need further assessment
        return response.redirect(`/${version}/check-packaging-reporting/v2/supplied-to-business`)
    }
    
    // Small producers skip Part 4 and go directly to Part 5
    return response.redirect(`/${version}/check-packaging-reporting/v2/drinks-container`)
})

// Part 4: Supplied to Business (Large producers only)
router.post('/check-packaging-reporting/v2/supplied-to-business-answer', function(request, response) {
    var suppliedToBusiness = request.session.data['supplied-to-business']
    
    if (suppliedToBusiness === 'no') {
        // Not supplied to business = Household
        request.session.data['packaging-type-result'] = 'household'
        return response.redirect(`/${version}/check-packaging-reporting/v2/public-bins`)
    }
    // Supplied to business - check if end user
    return response.redirect(`/${version}/check-packaging-reporting/v2/end-user`)
})

// Part 4: End User
router.post('/check-packaging-reporting/v2/end-user-answer', function(request, response) {
    var isEndUser = request.session.data['is-end-user']
    
    if (isEndUser === 'yes') {
        // Is end user - check for evidence
        return response.redirect(`/${version}/check-packaging-reporting/v2/evidence-end-user`)
    }
    // Supplies onwards - check if designed for business
    return response.redirect(`/${version}/check-packaging-reporting/v2/designed-for-business`)
})

// Part 4: Evidence End User
router.post('/check-packaging-reporting/v2/evidence-end-user-answer', function(request, response) {
    var hasEvidence = request.session.data['has-end-user-evidence']
    
    if (hasEvidence === 'yes') {
        // Has evidence - Non-household
        request.session.data['packaging-type-result'] = 'non-household'
    } else {
        // No evidence - Household
        request.session.data['packaging-type-result'] = 'household'
    }
    return response.redirect(`/${version}/check-packaging-reporting/v2/public-bins`)
})

// Part 4: Designed for Business
router.post('/check-packaging-reporting/v2/designed-for-business-answer', function(request, response) {
    var designedForBusiness = request.session.data['designed-for-business']
    
    if (designedForBusiness === 'no') {
        // Could be used by consumers - Household
        request.session.data['packaging-type-result'] = 'household'
        return response.redirect(`/${version}/check-packaging-reporting/v2/public-bins`)
    }
    // Designed only for business - check disposal
    return response.redirect(`/${version}/check-packaging-reporting/v2/disposed-household`)
})

// Part 4: Disposed in Household
router.post('/check-packaging-reporting/v2/disposed-household-answer', function(request, response) {
    var disposedHousehold = request.session.data['disposed-household']
    
    if (disposedHousehold === 'yes') {
        // Likely to end up in household/public bin - Household
        request.session.data['packaging-type-result'] = 'household'
    } else {
        // Not likely - Non-household
        request.session.data['packaging-type-result'] = 'non-household'
    }
    return response.redirect(`/${version}/check-packaging-reporting/v2/public-bins`)
})

// Part 4: Public Bins
router.post('/check-packaging-reporting/v2/public-bins-answer', function(request, response) {
    var publicBins = request.session.data['public-bins']
    
    if (publicBins === 'yes') {
        // Override previous result - report as public bins
        request.session.data['packaging-type-result'] = 'public-bins'
    }
    // Continue to Part 5: Special categories
    return response.redirect(`/${version}/check-packaging-reporting/v2/drinks-container`)
})

// Part 5: Drinks Container
router.post('/check-packaging-reporting/v2/drinks-container-answer', function(request, response) {
    return response.redirect(`/${version}/check-packaging-reporting/v2/reusable`)
})

// Part 5: Reusable
router.post('/check-packaging-reporting/v2/reusable-answer', function(request, response) {
    return response.redirect(`/${version}/check-packaging-reporting/v2/material-type`)
})

// Part 5: Material Type
router.post('/check-packaging-reporting/v2/material-type-answer', function(request, response) {
    return response.redirect(`/${version}/check-packaging-reporting/v2/packaging-weight`)
})

// Part 5: Packaging Weight
router.post('/check-packaging-reporting/v2/packaging-weight-answer', function(request, response) {
    var producerStatus = request.session.data['producer-status']
    
    if (producerStatus === 'large') {
        // Large producers need recyclability assessment (Part 6)
        return response.redirect(`/${version}/check-packaging-reporting/v2/medical-products`)
    }
    // Small producers go directly to summary
    return response.redirect(`/${version}/check-packaging-reporting/v2/result-summary`)
})

// Part 6: Medical Products (Large producers only)
router.post('/check-packaging-reporting/v2/medical-products-answer', function(request, response) {
    var medicalProducts = request.session.data['medical-products']
    
    if (medicalProducts === 'yes') {
        return response.redirect(`/${version}/check-packaging-reporting/v2/medical-required-red`)
    }
    return response.redirect(`/${version}/check-packaging-reporting/v2/automatic-red`)
})

// Part 6: Medical Required Red
router.post('/check-packaging-reporting/v2/medical-required-red-answer', function(request, response) {
    var medicalRequiredRed = request.session.data['medical-required-red']
    
    if (medicalRequiredRed === 'yes') {
        // Required to be non-recyclable - Amber Medical
        request.session.data['recyclability-result'] = 'amber-medical'
        return response.redirect(`/${version}/check-packaging-reporting/v2/result-summary`)
    }
    // Continue to assess but flag as medical
    request.session.data['is-medical'] = true
    return response.redirect(`/${version}/check-packaging-reporting/v2/automatic-red`)
})

// Part 6: Automatic Red
router.post('/check-packaging-reporting/v2/automatic-red-answer', function(request, response) {
    var automaticRed = request.session.data['automatic-red']
    var isMedical = request.session.data['is-medical']
    
    if (automaticRed === 'yes') {
        // Contains automatic red items - Red
        request.session.data['recyclability-result'] = isMedical ? 'red-medical' : 'red'
        return response.redirect(`/${version}/check-packaging-reporting/v2/result-summary`)
    }
    return response.redirect(`/${version}/check-packaging-reporting/v2/widely-collected`)
})

// Part 6: Widely Collected
router.post('/check-packaging-reporting/v2/widely-collected-answer', function(request, response) {
    var widelyCollected = request.session.data['widely-collected']
    
    if (widelyCollected === 'yes') {
        // Widely collected - continue assessment
        request.session.data['max-recyclability'] = 'green'
        return response.redirect(`/${version}/check-packaging-reporting/v2/sorted-reprocessed`)
    }
    // Not widely collected - check take-back scheme
    return response.redirect(`/${version}/check-packaging-reporting/v2/take-back-scheme`)
})

// Part 6: Take-back Scheme
router.post('/check-packaging-reporting/v2/take-back-scheme-answer', function(request, response) {
    var takeBackScheme = request.session.data['take-back-scheme']
    var isMedical = request.session.data['is-medical']
    
    if (takeBackScheme === 'yes') {
        // Has take-back scheme - max is Amber
        request.session.data['max-recyclability'] = 'amber'
        return response.redirect(`/${version}/check-packaging-reporting/v2/sorted-reprocessed`)
    }
    // No take-back scheme - Red
    request.session.data['recyclability-result'] = isMedical ? 'red-medical' : 'red'
    return response.redirect(`/${version}/check-packaging-reporting/v2/result-summary`)
})

// Part 6: Sorted and Reprocessed
router.post('/check-packaging-reporting/v2/sorted-reprocessed-answer', function(request, response) {
    var sortedReprocessed = request.session.data['sorted-reprocessed']
    var maxRecyclability = request.session.data['max-recyclability'] || 'green'
    var isMedical = request.session.data['is-medical']
    
    var result
    
    if (sortedReprocessed === 'significant-contaminants') {
        // Significant contaminants - Red
        result = 'red'
    } else if (sortedReprocessed === 'minor-contaminants') {
        // Minor contaminants - Amber
        result = 'amber'
    } else {
        // No issues - Green (or Amber if max is amber from take-back)
        result = maxRecyclability
    }
    
    // Apply medical suffix if applicable
    if (isMedical) {
        result = result + '-medical'
    }
    
    request.session.data['recyclability-result'] = result
    return response.redirect(`/${version}/check-packaging-reporting/v2/result-summary`)
})

// ========================================
// POM Report Creator (standalone journey – same flow as check-packaging-reporting v2)
// ========================================

var reportCreatorBase = version + '/pom/report-creator'

// Decision tree: use ?view=large, ?view=small or ?view=screenshots so only one Mermaid diagram is rendered (avoids syntax error when switching tabs)
router.get('/pom/report-creator/decision-tree', function (request, response) {
  var view = request.query.view
  if (view !== 'small' && view !== 'screenshots') view = 'large'
  response.render('3r/pom/report-creator/decision-tree', { view: view })
})

// ========================================
// POM Report Creator v2 (optimised flow – single packaging type, merged collection route)
// ========================================
var reportCreatorV2Base = version + '/pom/report-creator/v2'
var reportCreatorV2View = '3r/pom/report-creator/v2'

function v2Get (path, viewName) {
  router.get('/pom/report-creator/v2/' + path, function (req, res) {
    res.render(viewName ? reportCreatorV2View + '/' + viewName : reportCreatorV2View + '/' + path)
  })
}
function v2Post (path, fn) {
  router.post('/pom/report-creator/v2/' + path, fn)
}

v2Get('start')
v2Get('producer-status')
v2Get('packaging-activity')
v2Get('packaging-class')
v2Get('packaging-type')
v2Get('drinks-container')
v2Get('reusable')
v2Get('material-type')
v2Get('packaging-weight')
v2Get('medical-products')
v2Get('medical-required-red')
v2Get('automatic-red')
v2Get('collection-route')
v2Get('sorted-reprocessed')
v2Get('add-reference')
v2Get('result-summary')
v2Get('clear-data-confirm')
router.get('/pom/report-creator/v2/decision-tree', function (req, res) {
  var view = req.query.view
  if (view !== 'small' && view !== 'screenshots') view = 'large'
  res.render(reportCreatorV2View + '/decision-tree', { view: view })
})

v2Post('producer-status-answer', function (req, res) {
  return res.redirect(`/${reportCreatorV2Base}/packaging-activity`)
})
v2Post('packaging-activity-answer', function (req, res) {
  return res.redirect(`/${reportCreatorV2Base}/packaging-class`)
})
v2Post('packaging-class-answer', function (req, res) {
  var producerStatus = req.session.data['producer-status']
  var packagingClass = req.session.data['packaging-class']
  if (producerStatus === 'large') {
    if (packagingClass === 'secondary' || packagingClass === 'tertiary') {
      req.session.data['packaging-type-result'] = 'non-household'
      return res.redirect(`/${reportCreatorV2Base}/drinks-container`)
    }
    return res.redirect(`/${reportCreatorV2Base}/packaging-type`)
  }
  return res.redirect(`/${reportCreatorV2Base}/drinks-container`)
})
v2Post('packaging-type-answer', function (req, res) {
  return res.redirect(`/${reportCreatorV2Base}/drinks-container`)
})
v2Post('drinks-container-answer', function (req, res) {
  var producerStatus = req.session.data['producer-status']
  if (producerStatus === 'large') {
    return res.redirect(`/${reportCreatorV2Base}/reusable`)
  }
  return res.redirect(`/${reportCreatorV2Base}/material-type`)
})
v2Post('reusable-answer', function (req, res) {
  return res.redirect(`/${reportCreatorV2Base}/material-type`)
})
v2Post('material-type-answer', function (req, res) {
  return res.redirect(`/${reportCreatorV2Base}/packaging-weight`)
})
v2Post('packaging-weight-answer', function (req, res) {
  var producerStatus = req.session.data['producer-status']
  if (producerStatus === 'large') {
    return res.redirect(`/${reportCreatorV2Base}/medical-products`)
  }
  return res.redirect(`/${reportCreatorV2Base}/add-reference`)
})
v2Post('medical-products-answer', function (req, res) {
  var medicalProducts = req.session.data['medical-products']
  if (medicalProducts === 'yes') {
    return res.redirect(`/${reportCreatorV2Base}/medical-required-red`)
  }
  return res.redirect(`/${reportCreatorV2Base}/automatic-red`)
})
v2Post('medical-required-red-answer', function (req, res) {
  var medicalRequiredRed = req.session.data['medical-required-red']
  if (medicalRequiredRed === 'yes') {
    req.session.data['recyclability-result'] = 'amber-medical'
    return res.redirect(`/${reportCreatorV2Base}/add-reference`)
  }
  req.session.data['is-medical'] = true
  return res.redirect(`/${reportCreatorV2Base}/automatic-red`)
})
v2Post('automatic-red-answer', function (req, res) {
  var automaticRed = req.session.data['automatic-red']
  var isMedical = req.session.data['is-medical']
  if (automaticRed === 'yes') {
    req.session.data['recyclability-result'] = isMedical ? 'red-medical' : 'red'
    return res.redirect(`/${reportCreatorV2Base}/add-reference`)
  }
  return res.redirect(`/${reportCreatorV2Base}/collection-route`)
})
v2Post('collection-route-answer', function (req, res) {
  var route = req.session.data['collection-route']
  if (route === 'neither') {
    req.session.data['recyclability-result'] = req.session.data['is-medical'] ? 'red-medical' : 'red'
    return res.redirect(`/${reportCreatorV2Base}/add-reference`)
  }
  if (route === 'kerbside') req.session.data['max-recyclability'] = 'green'
  if (route === 'take-back-only') req.session.data['max-recyclability'] = 'amber'
  return res.redirect(`/${reportCreatorV2Base}/sorted-reprocessed`)
})
v2Post('sorted-reprocessed-answer', function (req, res) {
  var sortedReprocessed = req.session.data['sorted-reprocessed']
  var maxRecyclability = req.session.data['max-recyclability'] || 'green'
  var isMedical = req.session.data['is-medical']
  var result
  if (sortedReprocessed === 'significant-contaminants') result = 'red'
  else if (sortedReprocessed === 'minor-contaminants') result = 'amber'
  else result = maxRecyclability
  if (isMedical) result = result + '-medical'
  req.session.data['recyclability-result'] = result
  return res.redirect(`/${reportCreatorV2Base}/add-reference`)
})
v2Post('add-reference-answer', function (req, res) {
  var addReference = req.session.data['add-reference']
  if (addReference !== 'yes') {
    var prevResults = req.session.data['report-creator-previous-results'] || []
    req.session.data['packaging-data-reference'] = 'Packaging component ' + (prevResults.length + 1)
  }
  return res.redirect(`/${reportCreatorV2Base}/result-summary`)
})
v2Post('result-summary-answer', function (req, res) {
  var next = req.session.data['result-summary-next']
  if (next === 'finish-submit') {
    return res.redirect(`/${version}/pom/loading-confirmation`)
  }
  if (next === 'clear-data') {
    return res.redirect(`/${reportCreatorV2Base}/clear-data-confirm`)
  }
  if (next === 'add-more') {
    var v2Keys = ['producer-status', 'packaging-activity', 'packaging-class', 'packaging-type-result', 'drinks-container', 'drinks-container-units', 'reusable', 'material-type', 'packaging-weight', 'medical-products', 'medical-required-red', 'automatic-red', 'is-medical', 'collection-route', 'max-recyclability', 'sorted-reprocessed', 'recyclability-result', 'packaging-data-reference', 'add-reference']
    var prev = {}
    v2Keys.forEach(function (k) {
      if (req.session.data[k] !== undefined) prev[k] = req.session.data[k]
    })
    if (!req.session.data['report-creator-previous-results']) req.session.data['report-creator-previous-results'] = []
    req.session.data['report-creator-previous-results'].push(prev)
    v2Keys.forEach(function (k) { delete req.session.data[k] })
    return res.redirect(`/${reportCreatorV2Base}/producer-status`)
  }
  return res.redirect(`/${reportCreatorV2Base}/start`)
})
v2Post('clear-data-confirm-answer', function (req, res) {
  var confirm = req.session.data['clear-data-confirm']
  if (confirm === 'yes') {
    var keys = ['producer-status', 'packaging-activity', 'packaging-class', 'packaging-type-result', 'drinks-container', 'reusable', 'material-type', 'packaging-weight', 'medical-products', 'medical-required-red', 'automatic-red', 'is-medical', 'collection-route', 'max-recyclability', 'sorted-reprocessed', 'recyclability-result', 'packaging-data-reference', 'add-reference']
    keys.forEach(function (k) { delete req.session.data[k] })
    req.session.data['report-creator-previous-results'] = []
    return res.redirect(`/${reportCreatorV2Base}/producer-status`)
  }
  return res.redirect(`/${reportCreatorV2Base}/result-summary`)
})

router.get('/pom/report-creator/v2/remove-current', function (req, res) {
  var keys = ['producer-status', 'packaging-activity', 'packaging-class', 'packaging-type-result', 'drinks-container', 'reusable', 'material-type', 'packaging-weight', 'medical-products', 'medical-required-red', 'automatic-red', 'is-medical', 'collection-route', 'max-recyclability', 'sorted-reprocessed', 'recyclability-result', 'packaging-data-reference', 'add-reference']
  keys.forEach(function (k) { delete req.session.data[k] })
  var prevResults = req.session.data['report-creator-previous-results'] || []
  if (prevResults.length === 0) return res.redirect(`/${reportCreatorV2Base}/start`)
  return res.redirect(`/${reportCreatorV2Base}/result-summary`)
})

router.get('/pom/report-creator/v2/remove-result', function (req, res) {
  var index = parseInt(req.query.index, 10)
  var prevResults = req.session.data['report-creator-previous-results'] || []
  if (!isNaN(index) && index >= 0 && index < prevResults.length) {
    prevResults.splice(index, 1)
    req.session.data['report-creator-previous-results'] = prevResults
  }
  return res.redirect(`/${reportCreatorV2Base}/result-summary`)
})

// =====================================================
// Report Creator V3
// =====================================================

var reportCreatorV3Base = version + '/pom/report-creator/v3'
var reportCreatorV3View = '3r/pom/report-creator/v3'

// Change links from result summary use ?return=summary; POST handlers shortcut back when possible
router.use('/pom/report-creator/v3', function (req, res, next) {
  if (req.method === 'GET' && req.query.return === 'summary') {
    req.session.data['v3-return-to-summary'] = true
  }
  next()
})

function v3ReturnToSummary (req) {
  return req.session.data['v3-return-to-summary'] === true
}

function v3RedirectToV3ResultSummary (req, res) {
  delete req.session.data['v3-return-to-summary']
  return res.redirect(`/${reportCreatorV3Base}/result-summary`)
}

function v3Get (path, viewName) {
  router.get('/pom/report-creator/v3/' + path, function (req, res) {
    res.render(viewName ? reportCreatorV3View + '/' + viewName : reportCreatorV3View + '/' + path)
  })
}
function v3Post (path, fn) {
  router.post('/pom/report-creator/v3/' + path, fn)
}

v3Get('start')
v3Get('producer-status')
v3Get('packaging-activity')
v3Get('packaging-class')
v3Get('packaging-type')
v3Get('supplied-to-business')
v3Get('end-user')
v3Get('evidence-end-user')
v3Get('designed-for-business')
v3Get('disposed-household')
v3Get('public-bins')
v3Get('drinks-container')
v3Get('reusable')
v3Get('material-type')
v3Get('packaging-weight')
v3Get('medical-products')
v3Get('medical-required-red')
v3Get('automatic-red')
v3Get('collection-route')
v3Get('sorted-reprocessed')
v3Get('add-reference')
router.get('/pom/report-creator/v3/result-summary', function (req, res) {
  delete req.session.data['v3-return-to-summary']
  res.render(reportCreatorV3View + '/result-summary')
})
v3Get('clear-data-confirm')
v3Get('self-managed-own-cost')
v3Get('self-managed-collection-type')
v3Get('self-managed-recycled')
v3Get('self-managed-nation-collected')
v3Get('self-managed-nation-recycling')

router.get('/pom/report-creator/v3/decision-tree', function (req, res) {
  var tab = req.query.tab || 'full'
  var allowed = ['full', 'small', 'large', 'selfmanaged']
  if (allowed.indexOf(tab) === -1) tab = 'full'
  res.render(reportCreatorV3View + '/decision-tree', { tab: tab })
})

v3Post('producer-status-answer', function (req, res) {
  return res.redirect(`/${reportCreatorV3Base}/add-reference`)
})
v3Post('packaging-activity-answer', function (req, res) {
  if (v3ReturnToSummary(req)) return v3RedirectToV3ResultSummary(req, res)
  return res.redirect(`/${reportCreatorV3Base}/packaging-class`)
})
v3Post('packaging-class-answer', function (req, res) {
  var producerStatus = req.session.data['producer-status']
  var packagingClass = req.session.data['packaging-class']
  if (producerStatus === 'large') {
    if (packagingClass === 'secondary' || packagingClass === 'tertiary') {
      req.session.data['packaging-type-result'] = 'non-household'
      return res.redirect(`/${reportCreatorV3Base}/drinks-container`)
    }
    return res.redirect(`/${reportCreatorV3Base}/packaging-type`)
  }
  return res.redirect(`/${reportCreatorV3Base}/drinks-container`)
})
v3Post('packaging-type-answer', function (req, res) {
  if (v3ReturnToSummary(req)) return v3RedirectToV3ResultSummary(req, res)
  return res.redirect(`/${reportCreatorV3Base}/drinks-container`)
})
v3Post('supplied-to-business-answer', function (req, res) {
  var val = req.session.data['supplied-to-business']
  if (val === 'yes') return res.redirect(`/${reportCreatorV3Base}/end-user`)
  req.session.data['packaging-type-result'] = 'household'
  return res.redirect(`/${reportCreatorV3Base}/public-bins`)
})
v3Post('end-user-answer', function (req, res) {
  var val = req.session.data['is-end-user']
  if (val === 'yes') return res.redirect(`/${reportCreatorV3Base}/evidence-end-user`)
  return res.redirect(`/${reportCreatorV3Base}/designed-for-business`)
})
v3Post('evidence-end-user-answer', function (req, res) {
  var val = req.session.data['has-end-user-evidence']
  req.session.data['packaging-type-result'] = val === 'yes' ? 'non-household' : 'household'
  return res.redirect(`/${reportCreatorV3Base}/public-bins`)
})
v3Post('designed-for-business-answer', function (req, res) {
  var val = req.session.data['designed-for-business']
  if (val === 'yes') return res.redirect(`/${reportCreatorV3Base}/disposed-household`)
  req.session.data['packaging-type-result'] = 'household'
  return res.redirect(`/${reportCreatorV3Base}/public-bins`)
})
v3Post('disposed-household-answer', function (req, res) {
  var val = req.session.data['disposed-household']
  req.session.data['packaging-type-result'] = val === 'yes' ? 'household' : 'non-household'
  return res.redirect(`/${reportCreatorV3Base}/public-bins`)
})
v3Post('public-bins-answer', function (req, res) {
  var val = req.session.data['public-bins']
  if (val === 'yes') req.session.data['packaging-type-result'] = 'public-bins'
  return res.redirect(`/${reportCreatorV3Base}/packaging-type`)
})
v3Post('drinks-container-answer', function (req, res) {
  if (v3ReturnToSummary(req)) return v3RedirectToV3ResultSummary(req, res)
  var producerStatus = req.session.data['producer-status']
  if (producerStatus === 'large') return res.redirect(`/${reportCreatorV3Base}/reusable`)
  return res.redirect(`/${reportCreatorV3Base}/material-type`)
})
v3Post('reusable-answer', function (req, res) {
  if (v3ReturnToSummary(req)) return v3RedirectToV3ResultSummary(req, res)
  return res.redirect(`/${reportCreatorV3Base}/material-type`)
})
v3Post('material-type-answer', function (req, res) {
  if (v3ReturnToSummary(req)) return v3RedirectToV3ResultSummary(req, res)
  return res.redirect(`/${reportCreatorV3Base}/packaging-weight`)
})
v3Post('packaging-weight-answer', function (req, res) {
  if (v3ReturnToSummary(req)) return v3RedirectToV3ResultSummary(req, res)
  var producerStatus = req.session.data['producer-status']
  if (producerStatus === 'large') return res.redirect(`/${reportCreatorV3Base}/medical-products`)
  return v3RedirectToV3ResultSummary(req, res)
})
v3Post('medical-products-answer', function (req, res) {
  var val = req.session.data['medical-products']
  if (val === 'yes') {
    req.session.data['is-medical'] = true
    return res.redirect(`/${reportCreatorV3Base}/medical-required-red`)
  }
  req.session.data['is-medical'] = false
  return res.redirect(`/${reportCreatorV3Base}/automatic-red`)
})
v3Post('medical-required-red-answer', function (req, res) {
  var val = req.session.data['medical-required-red']
  if (val === 'yes') {
    req.session.data['recyclability-result'] = 'amber-medical'
    return v3RedirectToV3ResultSummary(req, res)
  }
  return res.redirect(`/${reportCreatorV3Base}/automatic-red`)
})
v3Post('automatic-red-answer', function (req, res) {
  var val = req.session.data['automatic-red']
  var isMedical = req.session.data['is-medical']
  if (val === 'yes') {
    req.session.data['recyclability-result'] = isMedical ? 'red-medical' : 'red'
    return v3RedirectToV3ResultSummary(req, res)
  }
  return res.redirect(`/${reportCreatorV3Base}/collection-route`)
})
v3Post('collection-route-answer', function (req, res) {
  var route = req.session.data['collection-route']
  // Derive kerbside answer for self-managed flow
  req.session.data['sm-kerbside'] = route === 'kerbside' ? 'yes' : 'no'
  if (route === 'neither') {
    req.session.data['recyclability-result'] = req.session.data['is-medical'] ? 'red-medical' : 'red'
    return v3RedirectToV3ResultSummary(req, res)
  }
  if (route === 'kerbside') req.session.data['max-recyclability'] = 'green'
  if (route === 'take-back-only') req.session.data['max-recyclability'] = 'amber'
  return res.redirect(`/${reportCreatorV3Base}/sorted-reprocessed`)
})
v3Post('sorted-reprocessed-answer', function (req, res) {
  var sortedReprocessed = req.session.data['sorted-reprocessed']
  var maxRecyclability = req.session.data['max-recyclability'] || 'green'
  var isMedical = req.session.data['is-medical']
  var result
  if (sortedReprocessed === 'significant-contaminants') result = 'red'
  else if (sortedReprocessed === 'minor-contaminants') result = 'amber'
  else result = maxRecyclability
  if (isMedical) result = result + '-medical'
  req.session.data['recyclability-result'] = result
  if (v3ReturnToSummary(req) && req.session.data['self-managed-own-cost'] === 'no') {
    return v3RedirectToV3ResultSummary(req, res)
  }
  return res.redirect(`/${reportCreatorV3Base}/self-managed-own-cost`)
})
v3Post('add-reference-answer', function (req, res) {
  var addReference = req.session.data['add-reference']
  if (addReference !== 'yes') {
    var prevResults = req.session.data['report-creator-v3-previous-results'] || []
    var itemNumber = prevResults.length + 1
    req.session.data['packaging-data-reference'] = 'Packaging item ' + itemNumber
  }
  if (v3ReturnToSummary(req)) return v3RedirectToV3ResultSummary(req, res)
  return res.redirect(`/${reportCreatorV3Base}/packaging-activity`)
})
v3Post('self-managed-own-cost-answer', function (req, res) {
  var val = req.session.data['self-managed-own-cost']
  if (val === 'yes') {
    // Non-household (NH) — e.g. supplied to businesses and disposed commercially: skip collection-type → nation data
    if (req.session.data['packaging-type-result'] === 'non-household') {
      req.session.data['sm-org'] = 'yes'
      return res.redirect(`/${reportCreatorV3Base}/self-managed-nation-collected`)
    }
    return res.redirect(`/${reportCreatorV3Base}/self-managed-collection-type`)
  }
  return v3RedirectToV3ResultSummary(req, res)
})
v3Post('self-managed-collection-type-answer', function (req, res) {
  var val = req.session.data['self-managed-collection-type']
  if (val === 'from-consumers') {
    return res.redirect(`/${reportCreatorV3Base}/self-managed-recycled`)
  }
  if (val === 'on-site') {
    // Skip self-managed-recycled; nation-recycling needs sm-org (normally set in recycled-answer)
    req.session.data['sm-org'] = 'yes'
    return res.redirect(`/${reportCreatorV3Base}/self-managed-nation-collected`)
  }
  return res.redirect(`/${reportCreatorV3Base}/self-managed-recycled`)
})
v3Post('self-managed-recycled-answer', function (req, res) {
  var val = req.session.data['self-managed-recycled']
  if (val !== 'yes') return v3RedirectToV3ResultSummary(req, res)
  // Set sm-org based on collection-route (kerbside = classify as org waste first)
  var smKerbside = req.session.data['sm-kerbside']
  req.session.data['sm-org'] = smKerbside === 'yes' ? 'yes' : 'no'
  return res.redirect(`/${reportCreatorV3Base}/self-managed-nation-collected`)
})
v3Post('self-managed-nation-collected-answer', function (req, res) {
  return res.redirect(`/${reportCreatorV3Base}/self-managed-nation-recycling`)
})
v3Post('self-managed-nation-recycling-answer', function (req, res) {
  // Determine CM or OM outcome
  var smOrg = req.session.data['sm-org']
  req.session.data['sm-outcome'] = smOrg === 'yes' ? 'OM' : 'CM'
  return v3RedirectToV3ResultSummary(req, res)
})
v3Post('result-summary-answer', function (req, res) {
  var next = req.session.data['result-summary-next']
  if (next === 'finish-submit') return res.redirect(`/${version}/pom/loading-confirmation`)
  if (next === 'clear-data') return res.redirect(`/${reportCreatorV3Base}/clear-data-confirm`)
  if (next === 'add-more') {
    var v3Keys = [
      'producer-status', 'packaging-activity', 'packaging-class', 'packaging-type-result',
      'supplied-to-business', 'is-end-user', 'has-end-user-evidence', 'designed-for-business',
      'disposed-household', 'public-bins', 'drinks-container', 'reusable', 'material-type',
      'packaging-weight', 'drinks-container-units', 'medical-products', 'medical-required-red',
      'automatic-red', 'is-medical', 'collection-route', 'sm-kerbside', 'max-recyclability',
      'sorted-reprocessed', 'recyclability-result', 'skip-self-managed',
      'self-managed-own-cost', 'self-managed-collection-type', 'self-managed-recycled',
      'self-managed-nation-collected', 'self-managed-nation-recycling', 'sm-org', 'sm-outcome',
      'packaging-data-reference', 'add-reference'
    ]
    var prev = {}
    v3Keys.forEach(function (k) { if (req.session.data[k] !== undefined) prev[k] = req.session.data[k] })
    if (!req.session.data['report-creator-v3-previous-results']) req.session.data['report-creator-v3-previous-results'] = []
    req.session.data['report-creator-v3-previous-results'].push(prev)
    v3Keys.forEach(function (k) { delete req.session.data[k] })
    return res.redirect(`/${reportCreatorV3Base}/producer-status`)
  }
  return res.redirect(`/${reportCreatorV3Base}/start`)
})
v3Post('clear-data-confirm-answer', function (req, res) {
  var confirm = req.session.data['clear-data-confirm']
  if (confirm === 'yes') {
    var keys = [
      'producer-status', 'packaging-activity', 'packaging-class', 'packaging-type-result',
      'supplied-to-business', 'is-end-user', 'has-end-user-evidence', 'designed-for-business',
      'disposed-household', 'public-bins', 'drinks-container', 'reusable', 'material-type',
      'packaging-weight', 'drinks-container-units', 'medical-products', 'medical-required-red',
      'automatic-red', 'is-medical', 'collection-route', 'sm-kerbside', 'max-recyclability',
      'sorted-reprocessed', 'recyclability-result', 'skip-self-managed',
      'self-managed-own-cost', 'self-managed-collection-type', 'self-managed-recycled',
      'self-managed-nation-collected', 'self-managed-nation-recycling', 'sm-org', 'sm-outcome',
      'packaging-data-reference', 'add-reference'
    ]
    keys.forEach(function (k) { delete req.session.data[k] })
    req.session.data['report-creator-v3-previous-results'] = []
    return res.redirect(`/${reportCreatorV3Base}/producer-status`)
  }
  return v3RedirectToV3ResultSummary(req, res)
})

router.post('/pom/report-creator/producer-status-answer', function(request, response) {
    return response.redirect(`/${reportCreatorBase}/packaging-activity`)
})

router.post('/pom/report-creator/packaging-activity-answer', function(request, response) {
    return response.redirect(`/${reportCreatorBase}/packaging-class`)
})

router.post('/pom/report-creator/packaging-class-answer', function(request, response) {
    var producerStatus = request.session.data['producer-status']
    var packagingClass = request.session.data['packaging-class']

    if (producerStatus === 'large') {
        if (packagingClass === 'secondary' || packagingClass === 'tertiary') {
            request.session.data['packaging-type-result'] = 'non-household'
            return response.redirect(`/${reportCreatorBase}/public-bins`)
        }
        return response.redirect(`/${reportCreatorBase}/supplied-to-business`)
    }
    return response.redirect(`/${reportCreatorBase}/drinks-container`)
})

router.post('/pom/report-creator/secondary-tertiary-answer', function(request, response) {
    request.session.data['packaging-type-result'] = 'non-household'
    return response.redirect(`/${reportCreatorBase}/public-bins`)
})

router.post('/pom/report-creator/supplied-to-business-answer', function(request, response) {
    var suppliedToBusiness = request.session.data['supplied-to-business']
    if (suppliedToBusiness === 'yes') {
        request.session.data['packaging-type-result'] = 'household'
        return response.redirect(`/${reportCreatorBase}/public-bins`)
    }
    return response.redirect(`/${reportCreatorBase}/end-user`)
})

router.post('/pom/report-creator/end-user-answer', function(request, response) {
    var isEndUser = request.session.data['is-end-user']
    if (isEndUser === 'yes') {
        return response.redirect(`/${reportCreatorBase}/evidence-end-user`)
    }
    return response.redirect(`/${reportCreatorBase}/designed-for-business`)
})

router.post('/pom/report-creator/evidence-end-user-answer', function(request, response) {
    var hasEvidence = request.session.data['has-end-user-evidence']
    if (hasEvidence === 'yes') {
        request.session.data['packaging-type-result'] = 'non-household'
    } else {
        request.session.data['packaging-type-result'] = 'household'
    }
    return response.redirect(`/${reportCreatorBase}/public-bins`)
})

router.post('/pom/report-creator/designed-for-business-answer', function(request, response) {
    var designedForBusiness = request.session.data['designed-for-business']
    if (designedForBusiness === 'no') {
        request.session.data['packaging-type-result'] = 'household'
        return response.redirect(`/${reportCreatorBase}/public-bins`)
    }
    return response.redirect(`/${reportCreatorBase}/disposed-household`)
})

router.post('/pom/report-creator/disposed-household-answer', function(request, response) {
    var disposedHousehold = request.session.data['disposed-household']
    if (disposedHousehold === 'yes') {
        request.session.data['packaging-type-result'] = 'household'
    } else {
        request.session.data['packaging-type-result'] = 'non-household'
    }
    return response.redirect(`/${reportCreatorBase}/public-bins`)
})

router.post('/pom/report-creator/public-bins-answer', function(request, response) {
    var publicBins = request.session.data['public-bins']
    if (publicBins === 'yes') {
        request.session.data['packaging-type-result'] = 'public-bins'
    }
    return response.redirect(`/${reportCreatorBase}/drinks-container`)
})

router.post('/pom/report-creator/drinks-container-answer', function(request, response) {
    return response.redirect(`/${reportCreatorBase}/reusable`)
})

router.post('/pom/report-creator/reusable-answer', function(request, response) {
    return response.redirect(`/${reportCreatorBase}/material-type`)
})

router.post('/pom/report-creator/material-type-answer', function(request, response) {
    return response.redirect(`/${reportCreatorBase}/packaging-weight`)
})

router.post('/pom/report-creator/packaging-weight-answer', function(request, response) {
    var producerStatus = request.session.data['producer-status']
    if (producerStatus === 'large') {
        return response.redirect(`/${reportCreatorBase}/medical-products`)
    }
    return response.redirect(`/${reportCreatorBase}/add-reference`)
})

router.post('/pom/report-creator/medical-products-answer', function(request, response) {
    var medicalProducts = request.session.data['medical-products']
    if (medicalProducts === 'yes') {
        return response.redirect(`/${reportCreatorBase}/medical-required-red`)
    }
    return response.redirect(`/${reportCreatorBase}/automatic-red`)
})

router.post('/pom/report-creator/medical-required-red-answer', function(request, response) {
    var medicalRequiredRed = request.session.data['medical-required-red']
    if (medicalRequiredRed === 'yes') {
        request.session.data['recyclability-result'] = 'amber-medical'
        return response.redirect(`/${reportCreatorBase}/add-reference`)
    }
    request.session.data['is-medical'] = true
    return response.redirect(`/${reportCreatorBase}/automatic-red`)
})

router.post('/pom/report-creator/automatic-red-answer', function(request, response) {
    var automaticRed = request.session.data['automatic-red']
    var isMedical = request.session.data['is-medical']
    if (automaticRed === 'yes') {
        request.session.data['recyclability-result'] = isMedical ? 'red-medical' : 'red'
        return response.redirect(`/${reportCreatorBase}/add-reference`)
    }
    return response.redirect(`/${reportCreatorBase}/widely-collected`)
})

router.post('/pom/report-creator/widely-collected-answer', function(request, response) {
    var widelyCollected = request.session.data['widely-collected']
    if (widelyCollected === 'yes') {
        request.session.data['max-recyclability'] = 'green'
        return response.redirect(`/${reportCreatorBase}/sorted-reprocessed`)
    }
    return response.redirect(`/${reportCreatorBase}/take-back-scheme`)
})

router.post('/pom/report-creator/take-back-scheme-answer', function(request, response) {
    var takeBackScheme = request.session.data['take-back-scheme']
    var isMedical = request.session.data['is-medical']
    if (takeBackScheme === 'yes') {
        request.session.data['max-recyclability'] = 'amber'
        return response.redirect(`/${reportCreatorBase}/sorted-reprocessed`)
    }
    request.session.data['recyclability-result'] = isMedical ? 'red-medical' : 'red'
    return response.redirect(`/${reportCreatorBase}/add-reference`)
})

router.post('/pom/report-creator/sorted-reprocessed-answer', function(request, response) {
    var sortedReprocessed = request.session.data['sorted-reprocessed']
    var maxRecyclability = request.session.data['max-recyclability'] || 'green'
    var isMedical = request.session.data['is-medical']
    var result
    if (sortedReprocessed === 'significant-contaminants') {
        result = 'red'
    } else if (sortedReprocessed === 'minor-contaminants') {
        result = 'amber'
    } else {
        result = maxRecyclability
    }
    if (isMedical) {
        result = result + '-medical'
    }
    request.session.data['recyclability-result'] = result
    return response.redirect(`/${reportCreatorBase}/add-reference`)
})

router.post('/pom/report-creator/add-reference-answer', function(request, response) {
    var addReference = request.session.data['add-reference']
    if (addReference !== 'yes') {
        var prevResults = request.session.data['report-creator-previous-results'] || []
        var itemNumber = prevResults.length + 1
        request.session.data['packaging-data-reference'] = 'Packaging item ' + itemNumber
    }
    return response.redirect(`/${reportCreatorBase}/result-summary`)
})

var reportCreatorDataKeys = [
    'producer-status', 'packaging-activity', 'packaging-class', 'packaging-type-result',
    'supplied-to-business', 'is-end-user', 'has-end-user-evidence', 'designed-for-business',
    'disposed-household', 'public-bins', 'drinks-container', 'reusable', 'material-type',
    'packaging-weight', 'drinks-container-units', 'medical-products', 'medical-required-red',
    'automatic-red', 'is-medical', 'widely-collected', 'max-recyclability', 'take-back-scheme',
    'sorted-reprocessed', 'recyclability-result', 'result-summary-next', 'packaging-data-reference', 'add-reference'
]

router.post('/pom/report-creator/result-summary-answer', function(request, response) {
    var next = request.session.data['result-summary-next']
    if (next === 'finish-submit') {
        return response.redirect(`/${version}/pom/loading-confirmation`)
    }
    if (next === 'clear-data') {
        return response.redirect(`/${reportCreatorBase}/clear-data-confirm`)
    }
    if (next === 'add-more') {
        var prev = {}
        reportCreatorDataKeys.forEach(function(key) {
            if (request.session.data[key] !== undefined) {
                prev[key] = request.session.data[key]
            }
        })
        if (!request.session.data['report-creator-previous-results']) {
            request.session.data['report-creator-previous-results'] = []
        }
        request.session.data['report-creator-previous-results'].push(prev)
        return response.redirect(`/${reportCreatorBase}/producer-status`)
    }
    return response.redirect(`/${reportCreatorBase}/start`)
})

router.post('/pom/report-creator/clear-data-confirm-answer', function(request, response) {
    var confirm = request.session.data['clear-data-confirm']
    if (confirm === 'yes') {
        reportCreatorDataKeys.forEach(function(key) {
            delete request.session.data[key]
        })
        request.session.data['report-creator-previous-results'] = []
        return response.redirect(`/${reportCreatorBase}/start`)
    }
    return response.redirect(`/${reportCreatorBase}/result-summary`)
})

router.get('/pom/report-creator/remove-current', function(request, response) {
    reportCreatorDataKeys.forEach(function(key) {
        delete request.session.data[key]
    })
    var prevResults = request.session.data['report-creator-previous-results'] || []
    if (prevResults.length === 0) {
        return response.redirect(`/${reportCreatorBase}/start`)
    }
    return response.redirect(`/${reportCreatorBase}/result-summary`)
})

router.get('/pom/report-creator/remove-result', function(request, response) {
    var index = parseInt(request.query.index, 10)
    var prevResults = request.session.data['report-creator-previous-results'] || []
    if (!isNaN(index) && index >= 0 && index < prevResults.length) {
        prevResults.splice(index, 1)
        request.session.data['report-creator-previous-results'] = prevResults
    }
    return response.redirect(`/${reportCreatorBase}/result-summary`)
})

function reportCreatorRowToCsvCells(d) {
    var ref = (d['packaging-data-reference'] || '').trim()
    var producerStatus = d['producer-status'] === 'large' ? 'Large producer' : 'Small producer'
    var activityMap = { brand: 'Brand owner (BO)', 'packed-filled': 'Packer/filler (PF)', imported: 'Importer (IM)', empty: 'Seller of empty packaging (SE)', 'hired-loaned': 'Hirer/loaner (HL)', 'online-marketplace': 'Online marketplace (OM)' }
    var activity = activityMap[d['packaging-activity']] || 'Not specified'
    var classMap = { primary: 'Primary (P1)', secondary: 'Secondary (P2)', shipment: 'Shipment (P3)', tertiary: 'Tertiary (P4)' }
    var packagingClass = classMap[d['packaging-class']] || 'Not specified'
    var typeMap = { 'non-household': 'Non-household (NH)', household: 'Household (HH)', 'public-bins': 'Packaging commonly ending up in public bins (PB)' }
    var packagingType = d['producer-status'] === 'large' ? (typeMap[d['packaging-type-result']] || (d['packaging-type-result'] || 'Not determined')) : ''
    var specialCategory = d['drinks-container'] === 'yes' ? (d['packaging-type-result'] === 'non-household' ? 'Non-household drinks container (NHDC)' : 'Household drinks container (HDC)') : ''
    var reusable = (d['reusable'] === 'yes' && d['producer-status'] === 'large') ? (d['packaging-class'] === 'primary' ? 'Reusable primary packaging (RP)' : 'Reusable non-primary packaging (RNP)') : ''
    var materialMap = { aluminium: 'Aluminium (AL)', glass: 'Glass (GL)', steel: 'Steel (ST)', wood: 'Wood (WD)', 'paper-board': 'Paper or board (PC)', 'fibre-composite': 'Fibre-based composite (FC)', 'plastic-rigid': 'Plastic - rigid (PL-RI)', 'plastic-flexible': 'Plastic - flexible (PL-FL)', plastic: 'Plastic (PL)', other: 'Other (OT)' }
    var material = materialMap[d['material-type']] || 'Not specified'
    var weight = (d['packaging-weight'] || 'Not specified') + ' kg'
    var drinksUnits = (d['drinks-container'] === 'yes' && d['drinks-container-units']) ? String(d['drinks-container-units']) : ''
    var recyclabilityMap = { green: 'Green - Recyclable', amber: 'Amber - Partially recyclable', red: 'Red - Not recyclable', 'amber-medical': 'Amber - Medical', 'green-medical': 'Green - Medical', 'red-medical': 'Red - Medical' }
    var recyclability = d['producer-status'] === 'large' ? (recyclabilityMap[d['recyclability-result']] || (d['recyclability-result'] || 'Not determined')) : ''
    return [ref, producerStatus, activity, packagingClass, packagingType, specialCategory, reusable, material, weight, drinksUnits, recyclability]
}

// Packaging data 2025 LP submission schema (packaging_data_example_file_2025_LP_submission_v4.csv)
var PACKAGING_DATA_SCHEMA_HEADERS = ['organisation_id', 'subsidiary_id', 'organisation_size', 'submission_period', 'packaging_activity', 'packaging_type', 'packaging_class', 'packaging_material', 'packaging_material_subtype', 'from_country', 'to_country', 'packaging_material_weight', 'packaging_material_units', 'transitional_packaging_units', 'ram_rag_rating']

function reportCreatorRowToSchemaRow(d) {
    var organisationSize = d['producer-status'] === 'large' ? 'L' : 'S'
    var activitySchemaMap = { brand: 'BO', 'packed-filled': 'PF', imported: 'IM', empty: 'SE', 'hired-loaned': 'HL', 'online-marketplace': 'OM' }
    var packagingActivity = activitySchemaMap[d['packaging-activity']] || ''
    var packagingClassMap = { primary: 'P1', secondary: 'P2', shipment: 'P3', tertiary: 'P4' }
    var packagingClass = packagingClassMap[d['packaging-class']] || ''
    var packagingType = ''
    if (d['drinks-container'] === 'yes') {
        packagingType = d['packaging-type-result'] === 'non-household' ? 'NHDC' : 'HDC'
    } else if (d['producer-status'] === 'large') {
        var typeSchemaMap = { 'non-household': 'NH', household: 'HH', 'public-bins': 'PB' }
        packagingType = typeSchemaMap[d['packaging-type-result']] || ''
    }
    var materialSchemaMap = { aluminium: 'AL', glass: 'GL', steel: 'ST', wood: 'WD', 'paper-board': 'PC', 'fibre-composite': 'FC', 'plastic-rigid': 'PL', 'plastic-flexible': 'PL', plastic: 'PL', other: 'OT' }
    var packagingMaterial = materialSchemaMap[d['material-type']] || ''
    var packagingMaterialSubtype = ''
    if (d['material-type'] === 'plastic-rigid') packagingMaterialSubtype = 'Rigid'
    else if (d['material-type'] === 'plastic-flexible') packagingMaterialSubtype = 'Flexible'
    var weight = (d['packaging-weight'] != null && d['packaging-weight'] !== '') ? String(d['packaging-weight']) : ''
    var packagingMaterialUnits = (d['drinks-container'] === 'yes' && d['drinks-container-units']) ? String(d['drinks-container-units']) : ''
    var ramRagMap = { green: 'G', amber: 'A', red: 'R', 'amber-medical': 'A-M', 'green-medical': 'G-M', 'red-medical': 'R-M' }
    var ramRagRating = d['producer-status'] === 'large' ? (ramRagMap[d['recyclability-result']] || '') : ''
    return ['', '', organisationSize, '', packagingActivity, packagingType, packagingClass, packagingMaterial, packagingMaterialSubtype, '', '', weight, packagingMaterialUnits, '', ramRagRating]
}

function escapeCsvCell(val) {
    var s = String(val == null ? '' : val)
    if (s.indexOf(',') >= 0 || s.indexOf('"') >= 0 || s.indexOf('\n') >= 0 || s.indexOf('\r') >= 0) {
        return '"' + s.replace(/"/g, '""') + '"'
    }
    return s
}

router.get('/pom/report-creator/current-packaging-row', function(request, response) {
    var current = {}
    reportCreatorDataKeys.forEach(function(key) {
        if (request.session.data[key] !== undefined) {
            current[key] = request.session.data[key]
        }
    })
    if (Object.keys(current).length === 0) {
        return response.json({ headers: PACKAGING_DATA_SCHEMA_HEADERS, row: [] })
    }
    response.json({
        headers: PACKAGING_DATA_SCHEMA_HEADERS,
        row: reportCreatorRowToSchemaRow(current)
    })
})

router.get('/pom/report-creator/download-results-csv', function(request, response) {
    var prevResults = request.session.data['report-creator-previous-results'] || []
    var headers = PACKAGING_DATA_SCHEMA_HEADERS
    var rows = []
    prevResults.forEach(function(prev) {
        rows.push(reportCreatorRowToSchemaRow(prev))
    })
    var current = {}
    reportCreatorDataKeys.forEach(function(key) {
        if (request.session.data[key] !== undefined) {
            current[key] = request.session.data[key]
        }
    })
    if (Object.keys(current).length > 0) {
        rows.push(reportCreatorRowToSchemaRow(current))
    }
    var csvLines = [headers.map(escapeCsvCell).join(',')]
    rows.forEach(function(cells) {
        csvLines.push(cells.map(escapeCsvCell).join(','))
    })
    var csv = csvLines.join('\r\n')
    response.setHeader('Content-Type', 'text/csv; charset=utf-8')
    response.setHeader('Content-Disposition', 'attachment; filename="packaging-data-results.csv"')
    response.send('\uFEFF' + csv)
})

// =====================================================
// Circular Economy - Add Service
// =====================================================

router.post('/circular-economy/add-service-confirm', function(request, response) {
    var service = request.session.data['service']
    
    // Set the appropriate flag based on the service being added
    if (service === 'dwt') {
        request.session.data['service-dwt-added'] = true
    } else if (service === 'reprocessors') {
        request.session.data['service-reprocessors-added'] = true
    } else if (service === 'packaging-epr') {
        request.session.data['service-packaging-epr-added'] = true
    } else if (service === 'batteries-epr') {
        request.session.data['service-batteries-epr-added'] = true
    } else if (service === 'tobacco-epr') {
        request.session.data['service-tobacco-epr-added'] = true
    }
    
    return response.redirect(`/${version}/circular-economy/add-service-confirm`)
})

// Remove service
router.post('/circular-economy/remove-service-confirm', function(request, response) {
    var service = request.session.data['service']
    
    // Remove the appropriate flag based on the service being removed
    if (service === 'dwt') {
        request.session.data['service-dwt-added'] = false
    } else if (service === 'reprocessors') {
        request.session.data['service-reprocessors-added'] = false
    } else if (service === 'packaging-epr') {
        request.session.data['service-packaging-epr-added'] = false
    } else if (service === 'batteries-epr') {
        request.session.data['service-batteries-epr-added'] = false
    } else if (service === 'tobacco-epr') {
        request.session.data['service-tobacco-epr-added'] = false
    }
    
    return response.redirect(`/${version}/circular-economy`)
})

// =====================================================
// POM - Packaging Report Method (how to report: create new or upload CSV)
// =====================================================

router.post('/pom/packaging-report-method-answer', function(request, response) {
    var packagingReportMethod = request.session.data['packaging-report-method']
    
    if (packagingReportMethod === 'upload-csv') {
        return response.redirect(`/${version}/pom/file-upload/v2/packaging-report-upload`)
    }
    
    if (packagingReportMethod === 'update-last') {
        return response.redirect(`/${version}/pom/pom`)
    }
    
    // Create a new packaging report – go to report creator v4
    if (packagingReportMethod === 'create-new') {
        return response.redirect(`/${version}/pom`)
    }
    
    return response.redirect(`/${version}/registration/re-registration/pom`)
})

// Serve default packaging data CSV when no file is selected on upload
router.get('/pom/default-packaging-data.csv', function (request, response) {
  var csvPath = path.join(__dirname, '..', 'data', '2025-packaging-data.csv')
  response.type('text/csv')
  response.sendFile(csvPath)
})

router.post('/pom/packaging-report-upload-answer', function(request, response) {
    // Prototype: redirect to loading page (file upload not processed)
    return response.redirect(`/${version}/pom/loading-pom`)
})

router.post('/pom/pom-answer', function(request, response) {
    var pomNext = request.session.data['pom-next']
    if (pomNext === 'finish-submit') {
        return response.redirect(`/${version}/pom/loading-confirmation`)
    }
    // First two options (add-more, clear-data) reload the same page
    return response.redirect(`/${version}/pom/pom`)
})

router.post('/pom/check-packaging-data-error-answer', function(request, response) {
    var choice = request.body['check-packaging-data-error-choice']
    if (choice === 'upload-again') {
        return response.redirect(`/${version}/pom/packaging-report-upload?uploadAgain=1`)
    }
    if (choice === 'fix-one-by-one') {
        return response.redirect(`/${version}/pom/fix-packaging-data/1`)
    }
    return response.redirect(`/${version}/pom/check-packaging-data-error`)
})

// =====================================================
// POM file-upload journey (versioned copy under /pom/file-upload)
// =====================================================

var fileUploadBase = version + '/pom/file-upload'

router.post('/pom/file-upload/packaging-report-method-answer', function (request, response) {
  var packagingReportMethod = request.session.data['packaging-report-method']

  if (packagingReportMethod === 'upload-csv') {
    return response.redirect(`/${fileUploadBase}/packaging-report-upload`)
  }

  if (packagingReportMethod === 'update-last') {
    return response.redirect(`/${version}/pom/pom`)
  }

  if (packagingReportMethod === 'create-new') {
    return response.redirect(`/${version}/pom/report-creator/v2/producer-status`)
  }

  return response.redirect(`/${version}/registration/re-registration/pom`)
})

router.post('/pom/file-upload/packaging-report-upload-answer', function (request, response) {
  return response.redirect(`/${fileUploadBase}/loading-pom`)
})

router.post('/pom/file-upload/check-packaging-data-error-answer', function (request, response) {
  var choice = request.body['check-packaging-data-error-choice']
  if (choice === 'upload-again') {
    return response.redirect(`/${fileUploadBase}/packaging-report-upload?uploadAgain=1`)
  }
  if (choice === 'fix-one-by-one') {
    return response.redirect(`/${fileUploadBase}/fix-packaging-data/1`)
  }
  return response.redirect(`/${fileUploadBase}/check-packaging-data-error`)
})

router.post('/pom/file-upload/summary-of-uploads-answer', function (request, response) {
  return response.redirect(`/${fileUploadBase}/confirmation`)
})

router.post('/pom/file-upload/confirmation-answer', function (request, response) {
  request.session.data['packaging-data-submitted'] = true
  var now = new Date()
  var day = now.getDate()
  var month = now.toLocaleString('en-GB', { month: 'long' })
  var year = now.getFullYear()
  request.session.data['packaging-data-submitted-date'] = day + ' ' + month + ' ' + year
  return response.redirect(`/${version}/dashboard-producer-3`)
})

// =====================================================
// POM file-upload journey v2 (under /pom/file-upload/v2)
// =====================================================

var fileUploadV2Base = version + '/pom/file-upload/v2'

router.post('/pom/file-upload/v2/packaging-report-method-answer', function (request, response) {
  var packagingReportMethod = request.session.data['packaging-report-method']

  if (packagingReportMethod === 'upload-csv') {
    return response.redirect(`/${fileUploadV2Base}/packaging-report-upload`)
  }

  if (packagingReportMethod === 'update-last') {
    return response.redirect(`/${version}/pom/pom`)
  }

  if (packagingReportMethod === 'create-new') {
    return response.redirect(`/${version}/pom/report-creator/v2/producer-status`)
  }

  return response.redirect(`/${version}/registration/re-registration/pom`)
})

router.post('/pom/file-upload/v2/packaging-report-upload-answer', function (request, response) {
  return response.redirect(`/${fileUploadV2Base}/loading-pom`)
})

router.get('/pom/file-upload/v2/check-packaging-data-error-list', function (request, response) {
  var pageSize = 20
  var page = parseInt(request.query.page, 10)
  if (isNaN(page) || page < 1) page = 1
  var filterColumn = request.query.column || ''
  var pageBase = '/' + fileUploadV2Base + '/check-packaging-data-error-list'
  var pageQueryJoin = '?'
  if (filterColumn) {
    pageBase += '?column=' + encodeURIComponent(filterColumn)
    pageQueryJoin = '&'
  }
  response.render('3r/pom/file-upload/v2/check-packaging-data-error-list', {
    currentPage: page,
    pageSize: pageSize,
    pageBase: pageBase,
    pageQueryJoin: pageQueryJoin,
    filterColumn: filterColumn
  })
})

router.post('/pom/file-upload/v2/check-packaging-data-error-answer', function (request, response) {
  var choice = request.body['check-packaging-data-error-choice']
  if (choice === 'upload-again') {
    return response.redirect(`/${fileUploadV2Base}/packaging-report-upload?uploadAgain=1`)
  }
  if (choice === 'fix-one-by-one') {
    return response.redirect(`/${fileUploadV2Base}/fix-packaging-data/1`)
  }
  return response.redirect(`/${fileUploadV2Base}/check-packaging-data-error`)
})

router.post('/pom/file-upload/v2/summary-of-uploads-answer', function (request, response) {
  request.session.data['packaging-data-submitted'] = true
  var now = new Date()
  var day = now.getDate()
  var month = now.toLocaleString('en-GB', { month: 'long' })
  var year = now.getFullYear()
  request.session.data['packaging-data-submitted-date'] = day + ' ' + month + ' ' + year
  return response.redirect(`/${fileUploadV2Base}/upload-success`)
})

router.post('/pom/file-upload/v2/upload-success-answer', function (request, response) {
  var nextStep = request.session.data['upload-success-next']
  if (nextStep === 'save-and-finish') {
    request.session.data['packaging-data-submitted'] = true
    var now = new Date()
    var day = now.getDate()
    var month = now.toLocaleString('en-GB', { month: 'long' })
    var year = now.getFullYear()
    request.session.data['packaging-data-submitted-date'] = day + ' ' + month + ' ' + year
    return response.redirect(`/${version}/dashboard-producer-3`)
  }
  return response.redirect(`/${fileUploadV2Base}/destination-im-plastic`)
})

var destinationVolumeSteps = [
  {
    slug: 'destination-im-plastic',
    activityCode: 'IM',
    materialCode: 'PL',
    summaryGroup: 'Imported',
    materialLabel: 'Plastic',
    pageHint: 'Select all that apply.'
  },
  {
    slug: 'destination-im-paper-card',
    activityCode: 'IM',
    materialCode: 'PC',
    summaryGroup: 'Imported',
    materialLabel: 'Paper and card',
    pageHint: 'Select all that apply.'
  },
  {
    slug: 'destination-im-wood',
    activityCode: 'IM',
    materialCode: 'WD',
    summaryGroup: 'Imported',
    materialLabel: 'Wood',
    pageHint: 'Select all that apply.'
  },
  {
    slug: 'destination-so-plastic',
    activityCode: 'SO',
    materialCode: 'PL',
    summaryGroup: 'Supplied under own brand',
    materialLabel: 'Plastic',
    pageHint: 'Select all that apply.'
  },
  {
    slug: 'destination-so-paper-card',
    activityCode: 'SO',
    materialCode: 'PC',
    summaryGroup: 'Supplied under own brand',
    materialLabel: 'Paper and card',
    pageHint: 'Select all that apply.'
  },
  {
    slug: 'destination-pf-plastic',
    activityCode: 'PF',
    materialCode: 'PL',
    summaryGroup: 'Packer or filler',
    materialLabel: 'Plastic',
    pageHint: 'Select all that apply.'
  },
  {
    slug: 'destination-pf-paper-card',
    activityCode: 'PF',
    materialCode: 'PC',
    summaryGroup: 'Packer or filler',
    materialLabel: 'Paper and card',
    pageHint: 'Select all that apply.'
  },
  {
    slug: 'destination-pf-wood',
    activityCode: 'PF',
    materialCode: 'WD',
    summaryGroup: 'Packer or filler',
    materialLabel: 'Wood',
    pageHint: 'Select all that apply.'
  }
]

function loadDestinationReportedWeights () {
  var csvPath = path.join(__dirname, '..', 'data', 'packaging_data_example_file_with_destination_nation.csv')
  var weights = {}
  try {
    var lines = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/)
    for (var i = 1; i < lines.length; i++) {
      var cols = lines[i].split(',')
      if (cols.length < 12) continue
      var activityCode = String(cols[4] || '').trim().toUpperCase()
      var materialCode = String(cols[7] || '').trim().toUpperCase()
      var weight = parseInt(String(cols[11] || '').trim(), 10)
      if (!activityCode || !materialCode || isNaN(weight)) continue
      var key = activityCode + '|' + materialCode
      weights[key] = (weights[key] || 0) + weight
    }
  } catch (e) {}
  return weights
}

var destinationReportedWeights = loadDestinationReportedWeights()

function formatDestinationWeight (weight) {
  return Number(weight).toLocaleString('en-GB')
}

function destinationReportedInsetHtml (step) {
  var key = step.activityCode + '|' + step.materialCode
  var weight = destinationReportedWeights[key]
  if (!weight) return ''
  return 'From the <strong>' + formatDestinationWeight(weight) + ' kg</strong> of ' +
    step.summaryGroup.toLowerCase() + ' ' + step.materialLabel.toLowerCase() +
    ' reported, enter the percentage that ended up in each UK nation.'
}

function destinationQuestionHeading (summaryGroup, materialLabel) {
  return 'How much ' + summaryGroup.toLowerCase() + ' ' + materialLabel.toLowerCase() + ' packaging ended up in each UK nation?'
}

function normaliseSelectedNations (value) {
  if (!value) return []
  if (Array.isArray(value)) return value
  return [value]
}

function parseDestinationPercent (value) {
  var cleaned = String(value || '').replace(/%/g, '').replace(/,/g, '').trim()
  if (!cleaned) return 0
  var amount = parseFloat(cleaned)
  return isNaN(amount) ? 0 : amount
}

function saveDestinationVolumes (request, prefix) {
  var selectedNations = normaliseSelectedNations(request.body['destination-nations'] || request.session.data['destination-nations'])
  var doesNotKnow = selectedNations.indexOf('do-not-know') !== -1

  request.session.data[prefix + '-nations'] = selectedNations
  request.session.data[prefix + '-do-not-know'] = doesNotKnow ? 'yes' : 'no'

  var nationKeys = ['england', 'northern-ireland', 'scotland', 'wales']
  nationKeys.forEach(function (nationKey) {
    if (doesNotKnow || selectedNations.indexOf(nationKey) === -1) {
      request.session.data[prefix + '-' + nationKey] = ''
      return
    }
    request.session.data[prefix + '-' + nationKey] = request.body[nationKey + '-volume'] || ''
  })

  delete request.session.data['destination-nations']
}

function getDestinationAllocatedPercent (request) {
  var source = Object.assign({}, request.session.data || {}, request.body || {})
  var selectedNations = normaliseSelectedNations(source['destination-nations'])
  if (selectedNations.indexOf('do-not-know') !== -1) return 0

  var nationKeys = ['england', 'northern-ireland', 'scotland', 'wales']
  return nationKeys.reduce(function (total, nationKey) {
    if (selectedNations.length && selectedNations.indexOf(nationKey) === -1) return total
    return total + parseDestinationPercent(source[nationKey + '-volume'])
  }, 0)
}

function formatDestinationValue (sessionData, prefix) {
  if (sessionData[prefix + '-do-not-know'] === 'yes') {
    return "I don't know"
  }

  var nations = [
    { key: 'england', label: 'England' },
    { key: 'northern-ireland', label: 'Northern Ireland' },
    { key: 'scotland', label: 'Scotland' },
    { key: 'wales', label: 'Wales' }
  ]
  var selectedNations = normaliseSelectedNations(sessionData[prefix + '-nations'])
  var rows = nations.filter(function (nation) {
    return selectedNations.indexOf(nation.key) !== -1
  }).map(function (nation) {
    var value = sessionData[prefix + '-' + nation.key]
    return nation.label + ': ' + (value ? value + '%' : 'Not provided')
  })

  return rows.length ? rows.join('<br>') : 'Not provided'
}

function buildDestinationSummary (sessionData) {
  var summaryGroupOrder = ['Imported', 'Supplied under own brand', 'Packer or filler']
  var groups = {}

  destinationVolumeSteps.forEach(function (step) {
    if (!groups[step.summaryGroup]) {
      groups[step.summaryGroup] = []
    }
    groups[step.summaryGroup].push({
      key: { text: step.materialLabel },
      value: { html: formatDestinationValue(sessionData, step.slug) },
      actions: {
        items: [{
          href: `/${fileUploadV2Base}/${step.slug}?change=1`,
          text: 'Change',
          visuallyHiddenText: step.materialLabel + ' for ' + step.summaryGroup
        }]
      }
    })
  })

  return summaryGroupOrder.map(function (heading) {
    return {
      heading: heading,
      rows: groups[heading] || []
    }
  }).filter(function (section) {
    return section.rows.length
  })
}

function isDestinationChangeRequest (request) {
  return request.query.change === '1' || request.body.change === '1'
}

function getDestinationNextPath (currentSlug, fromChange) {
  if (fromChange) {
    return `/${fileUploadV2Base}/destination-check-answers`
  }
  var currentIndex = destinationVolumeSteps.findIndex(function (step) {
    return step.slug === currentSlug
  })
  if (currentIndex === -1 || currentIndex === destinationVolumeSteps.length - 1) {
    return `/${fileUploadV2Base}/destination-check-answers`
  }
  return `/${fileUploadV2Base}/${destinationVolumeSteps[currentIndex + 1].slug}`
}

destinationVolumeSteps.forEach(function (step, stepIndex) {
  router.get('/pom/file-upload/v2/' + step.slug, function (request, response) {
    var errorKey = 'error-' + step.slug
    var hasTotalError = !!request.session.data[errorKey]
    var fromChange = isDestinationChangeRequest(request)

    response.render('3r/pom/file-upload/v2/destination-volumes', {
      pageSlug: step.slug,
      sessionPrefix: step.slug,
      questionHeading: destinationQuestionHeading(step.summaryGroup, step.materialLabel),
      pageHint: step.pageHint,
      reportedAmountInsetHtml: destinationReportedInsetHtml(step),
      reportedWeight: destinationReportedWeights[step.activityCode + '|' + step.materialCode] || 0,
      summaryGroup: step.summaryGroup,
      materialLabel: step.materialLabel,
      progressCurrent: stepIndex + 1,
      progressTotal: destinationVolumeSteps.length,
      hasTotalError: hasTotalError,
      totalErrorMessage: hasTotalError ? 'The percentages entered must add up to 100% or less' : null,
      fromChange: fromChange
    })
  })

  router.post('/pom/file-upload/v2/' + step.slug + '-answer', function (request, response) {
    var errorKey = 'error-' + step.slug
    var fromChange = isDestinationChangeRequest(request)
    var allocated = getDestinationAllocatedPercent(request)
    saveDestinationVolumes(request, step.slug)

    if (allocated > 100) {
      request.session.data[errorKey] = true
      return response.redirect(`/${fileUploadV2Base}/${step.slug}` + (fromChange ? '?change=1' : ''))
    }

    delete request.session.data[errorKey]
    delete request.session.data.change
    return response.redirect(getDestinationNextPath(step.slug, fromChange))
  })
})

router.get('/pom/file-upload/v2/destination-check-answers', function (request, response) {
  response.render('3r/pom/file-upload/v2/destination-check-answers', {
    destinationSummary: buildDestinationSummary(request.session.data)
  })
})

router.post('/pom/file-upload/v2/destination-check-answers-answer', function (request, response) {
  return response.redirect(`/${fileUploadV2Base}/destination-complete`)
})

router.post('/pom/file-upload/v2/destination-complete-answer', function (request, response) {
  request.session.data['packaging-data-submitted'] = true
  var now = new Date()
  var day = now.getDate()
  var month = now.toLocaleString('en-GB', { month: 'long' })
  var year = now.getFullYear()
  request.session.data['packaging-data-submitted-date'] = day + ' ' + month + ' ' + year
  return response.redirect(`/${version}/dashboard-producer-3`)
})

// =====================================================
// Registration - Declaration answer (agree / change data)
// =====================================================

router.post('/registration/re-registration/declaration-answer', function (request, response) {
    var agree = request.body['declaration-agree']
    if (agree === 'yes') {
        request.session.data['registration-submitted'] = true
        var now = new Date()
        var day = now.getDate()
        var month = now.toLocaleString('en-GB', { month: 'long' })
        var year = now.getFullYear()
        request.session.data['registration-submitted-date'] = day + ' ' + month + ' ' + year
        return response.redirect(`/${version}/registration/re-registration/application-confirmation`)
    }
    // No – set task list statuses: in progress, in progress, completed, cannot start yet
    request.session.data['re-registration-section-1-status'] = 'in-progress'
    request.session.data['re-registration-section-2-status'] = 'in-progress'
    request.session.data['re-registration-section-3-status'] = 'completed'
    request.session.data['re-registration-section-4-status'] = 'cannot-start-yet'
    return response.redirect(`/${version}/registration/re-registration/task-list-1`)
})

// =====================================================
// Registration - Submit Application
// =====================================================

router.post('/registration/re-registration/application-confirmation', function(request, response) {
    // Set flag and submission date so dashboard shows updated content
    request.session.data['registration-submitted'] = true
    var now = new Date()
    var day = now.getDate()
    var month = now.toLocaleString('en-GB', { month: 'long' })
    var year = now.getFullYear()
    request.session.data['registration-submitted-date'] = day + ' ' + month + ' ' + year

    return response.redirect(`/${version}/registration/re-registration/application-confirmation`)
})

// How to pay – redirect to bank transfer, online or by phone
router.post('/registration/re-registration/pay-online', function (request, response) {
    var howToPay = request.session.data['howToPay']
    if (howToPay === 'transfer') {
        return response.redirect(`/${version}/registration/re-registration/pay-bank-transfer`)
    }
    if (howToPay === 'phone') {
        return response.redirect(`/${version}/registration/re-registration/pay-by-phone`)
    }
    // online – stay on pay-online flow (card details)
    return response.redirect(`/${version}/registration/re-registration/pay-online`)
})

// =====================================================
// POM – Packaging data entry (CSV-style form)
// =====================================================

// Load a row into session for editing, then show add form
router.get('/pom/edit/:index', function(request, response) {
    var index = parseInt(request.params.index, 10)
    var rows = request.session.data['pom-rows'] || []
    var row = rows[index]
    if (row) {
        request.session.data['pom-organisation-size'] = row.organisation_size
        request.session.data['pom-submission-period'] = row.submission_period
        request.session.data['pom-subsidiary-id'] = row.subsidiary_id || ''
        request.session.data['pom-packaging-activity'] = row.packaging_activity
        request.session.data['pom-packaging-type'] = row.packaging_type
        request.session.data['pom-packaging-class'] = row.packaging_class
        request.session.data['pom-packaging-material'] = row.packaging_material
        var sub = row.packaging_material_subtype || ''
        request.session.data['pom-packaging-material-subtype'] = (sub === 'Rigid' || sub === 'Flexible') ? sub : 'Other'
        request.session.data['pom-packaging-material-subtype-other'] = (sub && sub !== 'Rigid' && sub !== 'Flexible') ? sub : ''
        request.session.data['pom-from-country'] = row.from_country || ''
        request.session.data['pom-to-country'] = row.to_country || ''
        request.session.data['pom-packaging-material-weight'] = row.packaging_material_weight
        request.session.data['pom-packaging-material-units'] = row.packaging_material_units || ''
        request.session.data['pom-ram-rag-rating'] = row.ram_rag_rating || ''
        request.session.data['pom-edit-index'] = String(index)
    }
    return response.redirect(`/${version}/pom/add`)
})

// Save one row (new or update)
router.post('/pom/add-answer', function(request, response) {
    var body = request.body
    var editIndex = body['pom-edit-index']
    var subtype = body['pom-packaging-material-subtype']
    var subtypeOther = body['pom-packaging-material-subtype-other']
    var packagingMaterialSubtype = (subtype === 'Other' && subtypeOther) ? subtypeOther : (subtype || '')

    var row = {
        organisation_size: body['pom-organisation-size'] || '',
        submission_period: body['pom-submission-period'] || '',
        subsidiary_id: body['pom-subsidiary-id'] || '',
        packaging_activity: body['pom-packaging-activity'] || '',
        packaging_type: body['pom-packaging-type'] || '',
        packaging_class: body['pom-packaging-class'] || '',
        packaging_material: body['pom-packaging-material'] || '',
        packaging_material_subtype: packagingMaterialSubtype,
        from_country: body['pom-from-country'] || '',
        to_country: body['pom-to-country'] || '',
        packaging_material_weight: body['pom-packaging-material-weight'] || '',
        packaging_material_units: body['pom-packaging-material-units'] || '',
        ram_rag_rating: body['pom-ram-rag-rating'] || ''
    }

    var rows = request.session.data['pom-rows'] || []
    if (editIndex !== '' && editIndex !== undefined && !isNaN(parseInt(editIndex, 10))) {
        var idx = parseInt(editIndex, 10)
        if (idx >= 0 && idx < rows.length) {
            rows[idx] = row
        } else {
            rows.push(row)
        }
    } else {
        rows.push(row)
    }
    request.session.data['pom-rows'] = rows

    // Clear form fields and edit index
    request.session.data['pom-edit-index'] = ''
    request.session.data['pom-organisation-size'] = ''
    request.session.data['pom-submission-period'] = ''
    request.session.data['pom-subsidiary-id'] = ''
    request.session.data['pom-packaging-activity'] = ''
    request.session.data['pom-packaging-type'] = ''
    request.session.data['pom-packaging-class'] = ''
    request.session.data['pom-packaging-material'] = ''
    request.session.data['pom-packaging-material-subtype'] = ''
    request.session.data['pom-packaging-material-subtype-other'] = ''
    request.session.data['pom-from-country'] = ''
    request.session.data['pom-to-country'] = ''
    request.session.data['pom-packaging-material-weight'] = ''
    request.session.data['pom-packaging-material-units'] = ''
    request.session.data['pom-ram-rag-rating'] = ''

    return response.redirect(`/${version}/pom/start`)
})

// Remove one row
router.get('/pom/remove-row', function(request, response) {
    var index = parseInt(request.query.index, 10)
    var rows = request.session.data['pom-rows'] || []
    if (!isNaN(index) && index >= 0 && index < rows.length) {
        rows.splice(index, 1)
        request.session.data['pom-rows'] = rows
    }
    return response.redirect(`/${version}/pom/check-answers`)
})

// Confirm submit – go to confirmation
router.post('/pom/confirm', function(request, response) {
    return response.redirect(`/${version}/pom/confirmation`)
})

router.post('/pom/confirmation-answer', function (request, response) {
  request.session.data['packaging-data-submitted'] = true
  return response.redirect(`/${version}/dashboard-producer-3`)
})

// =====================================================
// POM report-creator v4 (item-first packaging flow)
// =====================================================

var reportCreatorV4Base = version + '/pom/report-creator/v4'
var reportCreatorV4View = '3r/pom/report-creator/v4'

function v4Get (path, viewName) {
  router.get('/pom/report-creator/v4/' + path, function (req, res) {
    res.render(viewName ? reportCreatorV4View + '/' + viewName : reportCreatorV4View + '/' + path)
  })
}

function v4Post (path, fn) {
  router.post('/pom/report-creator/v4/' + path, fn)
}

function v4EnsureItems (req) {
  if (!Array.isArray(req.session.data['v4-items'])) {
    req.session.data['v4-items'] = []
  }
  return req.session.data['v4-items']
}

var v4DefaultRegisteredActivities = ['brand', 'marketplace', 'import', 'pack']

var v4AllActivities = [
  {
    value: 'brand',
    text: 'Supply under your brand',
    hint: 'You supply packaged goods under your own brand, or you are a UK brand owner responsible for an import'
  },
  {
    value: 'marketplace',
    text: 'Supply through an online marketplace',
    hint: 'You operate a website allowing non-UK businesses to sell goods into the UK'
  },
  {
    value: 'import',
    text: 'Import',
    hint: 'You import packaging (filled or unfilled) and supply or discard it in the UK, and you are not the brand owner'
  },
  {
    value: 'empty',
    text: 'Supply as empty',
    hint: 'You manufacture or import empty packaging and supply it to a business that is not a large producer'
  },
  {
    value: 'hire',
    text: 'Hire or loan',
    hint: 'You hire or loan out reusable packaging (report on first supply only)'
  },
  {
    value: 'pack',
    text: 'Pack or fill',
    hint: 'You place goods into unbranded packaging (or branded packaging where the brand owner is not a large producer)'
  }
]

function v4EnsureSettings (req) {
  if (!req.session.data['v4-producer-size']) {
    req.session.data['v4-producer-size'] = 'large'
  }
  if (!Array.isArray(req.session.data['v4-registered-activities'])) {
    req.session.data['v4-registered-activities'] = v4DefaultRegisteredActivities.slice()
  }
  return {
    producerSize: req.session.data['v4-producer-size'],
    registeredActivities: req.session.data['v4-registered-activities']
  }
}

function v4SplitActivities (registeredActivities) {
  var registered = []
  var other = []
  v4AllActivities.forEach(function (activity) {
    if (registeredActivities.indexOf(activity.value) !== -1) {
      registered.push(activity)
    } else {
      other.push(activity)
    }
  })
  return { registered: registered, other: other }
}

function v4NormaliseSelectedIndexes (value) {
  if (!value) return []
  var list = Array.isArray(value) ? value : [value]
  return list.map(function (v) { return parseInt(v, 10) }).filter(function (n) { return !isNaN(n) })
}

function v4ReadWeight (data) {
  var mode = data['weight-mode'] || 'total'
  if (mode === 'unit') {
    var perUnit = parseFloat(String(data['weight-per-unit'] || '').replace(/,/g, '')) || 0
    var units = parseFloat(String(data['weight-units-count'] || '').replace(/,/g, '')) || 0
    var total = Math.round(perUnit * units * 100) / 100
    return {
      weight: String(total),
      weightPerUnit: String(data['weight-per-unit'] || '').trim(),
      weightUnits: String(data['weight-units-count'] || '').trim(),
      weightMode: 'unit'
    }
  }
  return {
    weight: String(data['weight-total'] || '').trim(),
    weightPerUnit: '',
    weightUnits: '',
    weightMode: 'total'
  }
}

function v4ClearWeightFields (req) {
  delete req.session.data['weight-mode']
  delete req.session.data['weight-total']
  delete req.session.data['weight-per-unit']
  delete req.session.data['weight-units-count']
  delete req.session.data['weight-unit']
  delete req.session.data['drinks-units']
  delete req.session.data['packaging-activity']
  delete req.session.data['website-address']
  delete req.session.data['packaging-function']
  delete req.session.data['apply-function-to-all']
  delete req.session.data['material-type']
  delete req.session.data['component-material']
}

function v4RenderActivityPage (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-activity-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    if (!items.length) {
      return res.redirect(`/${reportCreatorV4Base}/task-list`)
    }
    idx = 0
    req.session.data['v4-activity-index'] = 0
  }
  v4ClearWeightFields(req)
  // With multiple items, never pre-select — each item needs a fresh answer
  if (items.length > 1) {
    delete req.session.data['packaging-activity']
    delete req.session.data['website-address']
  } else if (items[idx].activity) {
    req.session.data['packaging-activity'] = items[idx].activity
    if (items[idx].activity === 'marketplace' && items[idx].websiteAddress) {
      req.session.data['website-address'] = items[idx].websiteAddress
    }
  }
  var settings = v4EnsureSettings(req)
  var activities = v4SplitActivities(settings.registeredActivities)
  var selectedActivity = req.session.data['packaging-activity']
  var preselect = items.length === 1
  var otherActivitiesOpen = preselect && activities.other.some(function (activity) {
    return activity.value === selectedActivity
  })

  function toRadioItem (activity) {
    var item = {
      value: activity.value,
      text: activity.text,
      hint: { text: activity.hint },
      checked: preselect && selectedActivity === activity.value
    }
    if (activity.value === 'marketplace') {
      item.conditional = { html: 'marketplace' }
    }
    return item
  }

  return res.render(reportCreatorV4View + '/packaging-activity', {
    items: items,
    itemName: items[idx].name,
    progressCurrent: idx + 1,
    progressTotal: items.length,
    registeredActivityItems: activities.registered.map(toRadioItem),
    otherActivityItems: activities.other.map(toRadioItem),
    otherActivitiesOpen: otherActivitiesOpen
  })
}

function v4AdvanceAfterMaterial (req, res) {
  var idx = parseInt(req.session.data['v4-activity-index'], 10)
  return v4StartWeightForItem(req, res, idx)
}

function v4ItemStatus (item) {
  if (item.done) return 'completed'
  if (item.activity || item.packagingFunction || item.material || item.weight ||
      (item.components && item.components.some(function (component) {
        return component.material || component.weight
      }))) {
    return 'in-progress'
  }
  return 'not-started'
}

function v4StartItemReporting (req, res, idx) {
  var items = v4EnsureItems(req)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  req.session.data['v4-activity-index'] = idx
  req.session.data['v4-current-item-index'] = idx
  v4ClearWeightFields(req)
  if (items[idx].isDrinksContainer) {
    req.session.data['drinks-containers-any'] = 'yes'
  } else if (items[idx].isDrinksContainer === false) {
    req.session.data['drinks-containers-any'] = 'no'
  } else {
    delete req.session.data['drinks-containers-any']
  }
  return res.redirect(`/${reportCreatorV4Base}/drinks-containers-v2`)
}

function v4StartWeightForItem (req, res, idx) {
  var items = v4EnsureItems(req)
  var item = items[idx]
  req.session.data['v4-current-item-index'] = idx
  v4ClearWeightFields(req)
  if (item.hasComponents && item.components && item.components.length) {
    req.session.data['v4-weight-comp-index'] = 0
    return res.redirect(`/${reportCreatorV4Base}/component-weight-v2`)
  }
  return res.redirect(`/${reportCreatorV4Base}/item-weight`)
}

function v4HandleComponentWeightAnswer (req, res, nextPath) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-current-item-index'], 10)
  var cIdx = parseInt(req.session.data['v4-weight-comp-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  var comps = items[idx].components || []
  var weightUnit = String(req.session.data['weight-unit'] || (nextPath === 'component-weight-v2' ? 'g' : 'kg'))
  if (weightUnit !== 'g') weightUnit = 'kg'
  var weight
  if (req.session.data['weight-mode'] === 'unit' && weightUnit === 'g') {
    var enteredPerUnit = parseFloat(String(req.session.data['weight-per-unit'] || '').replace(/,/g, '')) || 0
    var unitsCount = parseFloat(String(req.session.data['weight-units-count'] || '').replace(/,/g, '')) || 0
    var totalKg = Math.round((enteredPerUnit / 1000) * unitsCount * 1000000) / 1000000
    weight = {
      weight: String(totalKg),
      weightPerUnit: String(req.session.data['weight-per-unit'] || '').trim(),
      weightUnits: String(req.session.data['weight-units-count'] || '').trim(),
      weightMode: 'unit'
    }
  } else {
    weight = v4ReadWeight(req.session.data)
  }
  if (!isNaN(cIdx) && cIdx >= 0 && cIdx < comps.length) {
    comps[cIdx].weight = weight.weight
    comps[cIdx].weightPerUnit = weight.weightPerUnit
    comps[cIdx].weightUnits = weight.weightUnits
    comps[cIdx].weightMode = weight.weightMode
    if (nextPath === 'component-weight-v2') {
      comps[cIdx].weightUnit = weightUnit
    }
    items[idx].components = comps
  }
  req.session.data['v4-items'] = items
  cIdx = cIdx + 1
  if (cIdx < comps.length) {
    req.session.data['v4-weight-comp-index'] = cIdx
    v4ClearWeightFields(req)
    return res.redirect(`/${reportCreatorV4Base}/` + nextPath)
  }
  return res.redirect(`/${reportCreatorV4Base}/check-answers`)
}

function v4ItemHasMaterials (item) {
  if (item.hasComponents && item.components && item.components.length) {
    return item.components.every(function (component) { return !!component.material })
  }
  return !!item.material
}

function v4ContinueAfterFunction (req, res, idx) {
  var items = v4EnsureItems(req)
  var item = items[idx]
  if (v4ItemHasMaterials(item)) {
    return v4StartWeightForItem(req, res, idx)
  }
  if (item.hasComponents && item.components && item.components.length) {
    req.session.data['v4-material-comp-index'] = 0
    return res.redirect(`/${reportCreatorV4Base}/component-material`)
  }
  return res.redirect(`/${reportCreatorV4Base}/material-type`)
}

v4Get('how-to-classify')

v4Post('how-to-classify-answer', function (req, res) {
  v4EnsureSettings(req)
  return res.redirect(`/${reportCreatorV4Base}/list-items`)
})

router.get(['/pom', '/pom/', '/pom/index'], function (req, res) {
  v4EnsureSettings(req)
  res.render('3r/pom/index')
})

router.post(['/pom', '/pom/', '/pom/index'], function (req, res) {
  v4EnsureSettings(req)
  return res.redirect(`/${reportCreatorV4Base}/how-to-classify`)
})

router.get('/pom/report-creator/v4/start', function (req, res) {
  return res.redirect(301, `/${version}/pom`)
})

router.post('/pom/report-creator/v4/start-answer', function (req, res) {
  v4EnsureSettings(req)
  return res.redirect(`/${reportCreatorV4Base}/how-to-classify`)
})

router.get('/pom/report-creator/v4/settings', function (req, res) {
  v4EnsureSettings(req)
  var settingsSaved = !!req.session.data['v4-settings-saved']
  delete req.session.data['v4-settings-saved']
  res.render(reportCreatorV4View + '/settings', {
    settingsSaved: settingsSaved
  })
})

v4Post('settings-answer', function (req, res) {
  var size = req.body['v4-producer-size'] === 'small' ? 'small' : 'large'
  var activities = req.body['v4-registered-activities']
  if (!activities) {
    activities = []
  } else if (!Array.isArray(activities)) {
    activities = [activities]
  }
  var allowed = v4AllActivities.map(function (activity) { return activity.value })
  activities = activities.filter(function (value) {
    return allowed.indexOf(value) !== -1
  })
  req.session.data['v4-producer-size'] = size
  req.session.data['v4-registered-activities'] = activities
  req.session.data['v4-settings-saved'] = true
  return res.redirect(`/${reportCreatorV4Base}/settings`)
})

router.get('/pom/report-creator/v4/list-items', function (req, res) {
  delete req.session.data['error-item-name']
  res.render(reportCreatorV4View + '/list-items', {
    items: v4EnsureItems(req)
  })
})

v4Post('list-items-add', function (req, res) {
  var items = v4EnsureItems(req)
  var name = String(req.body['item-name'] || '').trim()
  delete req.session.data['error-item-name']
  if (!name) {
    req.session.data['error-item-name'] = true
    return res.redirect(`/${reportCreatorV4Base}/list-items`)
  }
  items.push({
    name: name,
    done: false,
    hasComponents: false,
    components: [],
    isDrinksContainer: false
  })
  req.session.data['v4-items'] = items
  delete req.session.data['item-name']
  return res.redirect(`/${reportCreatorV4Base}/list-items`)
})

router.get('/pom/report-creator/v4/list-items-remove', function (req, res) {
  var items = v4EnsureItems(req)
  var index = parseInt(req.query.index, 10)
  if (!isNaN(index) && index >= 0 && index < items.length) {
    items.splice(index, 1)
    req.session.data['v4-items'] = items
  }
  return res.redirect(`/${reportCreatorV4Base}/list-items`)
})

v4Post('list-items-answer', function (req, res) {
  var items = v4EnsureItems(req)
  if (!items.length) {
    req.session.data['error-item-name'] = true
    return res.redirect(`/${reportCreatorV4Base}/list-items`)
  }
  return res.redirect(`/${reportCreatorV4Base}/any-separate-components`)
})

router.get('/pom/report-creator/v4/drinks-containers', function (req, res) {
  var items = v4EnsureItems(req)
  var drinksItems = items.map(function (item, i) {
    return {
      value: String(i),
      text: item.name,
      checked: !!item.isDrinksContainer
    }
  })
  res.render(reportCreatorV4View + '/drinks-containers', {
    items: items,
    drinksItems: drinksItems
  })
})

v4Post('drinks-containers-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var selected = v4NormaliseSelectedIndexes(req.body['drinks-items'])
  items.forEach(function (item, i) {
    item.isDrinksContainer = selected.indexOf(i) !== -1
  })
  req.session.data['v4-items'] = items
  return res.redirect(`/${reportCreatorV4Base}/separate-components`)
})

router.get('/pom/report-creator/v4/drinks-containers-v2', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-current-item-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    idx = parseInt(req.session.data['v4-activity-index'], 10)
  }
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  req.session.data['v4-current-item-index'] = idx
  var isSingleItem = items.length === 1
  res.render(reportCreatorV4View + '/drinks-containers-v2', {
    items: items,
    isSingleItem: isSingleItem,
    itemName: items[idx].name,
    progressCurrent: idx + 1,
    progressTotal: items.length
  })
})

v4Post('drinks-containers-v2-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-current-item-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  var isYes = req.session.data['drinks-containers-any'] === 'yes'
  if (isYes) {
    if (items.length === 1) {
      items[0].isDrinksContainer = true
      req.session.data['v4-items'] = items
    }
    return res.redirect(`/${reportCreatorV4Base}/which-drinks-containers`)
  }
  if (items.length === 1) {
    items[0].isDrinksContainer = false
  } else {
    items.forEach(function (item) {
      item.isDrinksContainer = false
    })
  }
  req.session.data['v4-items'] = items
  return res.redirect(`/${reportCreatorV4Base}/medical-products`)
})

router.get('/pom/report-creator/v4/which-drinks-containers', function (req, res) {
  var items = v4EnsureItems(req)
  if (!items.length) return res.redirect(`/${reportCreatorV4Base}/list-items`)
  var allSelected = items.length > 0 && items.every(function (item) { return item.isDrinksContainer })
  res.render(reportCreatorV4View + '/which-drinks-containers', {
    items: items,
    allSelected: allSelected
  })
})

v4Post('which-drinks-containers-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var raw = req.body['drinks-items']
  var list = !raw ? [] : (Array.isArray(raw) ? raw : [raw])
  var all = list.indexOf('all') !== -1
  var selected = v4NormaliseSelectedIndexes(raw)
  items.forEach(function (item, i) {
    var isDrinks = all || selected.indexOf(i) !== -1
    item.isDrinksContainer = isDrinks
    if (isDrinks) {
      item.drinksUnits = String(req.body['drinks-units-' + i] || '').trim()
    } else {
      delete item.drinksUnits
    }
  })
  req.session.data['v4-items'] = items
  return res.redirect(`/${reportCreatorV4Base}/medical-products`)
})

router.get('/pom/report-creator/v4/separate-components', function (req, res) {
  var items = v4EnsureItems(req)
  var allSelected = items.length > 0 && items.every(function (item) { return item.hasComponents })
  var checkboxItems = [
    {
      value: 'all',
      text: 'All of them',
      behaviour: 'exclusive',
      checked: allSelected
    },
    { divider: 'Or, select all that apply' }
  ].concat(items.map(function (item, i) {
    return {
      value: String(i),
      text: item.name,
      checked: !allSelected && !!item.hasComponents
    }
  }))
  res.render(reportCreatorV4View + '/separate-components', {
    checkboxItems: checkboxItems
  })
})

v4Post('separate-components-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var raw = req.body['separate-items']
  var list = !raw ? [] : (Array.isArray(raw) ? raw : [raw])
  var all = list.indexOf('all') !== -1
  var selected = v4NormaliseSelectedIndexes(raw)
  items.forEach(function (item, i) {
    var has = all || selected.indexOf(i) !== -1
    item.hasComponents = has
    if (!has) item.components = []
  })
  req.session.data['v4-items'] = items
  var any = items.some(function (item) { return item.hasComponents })
  if (!any) return res.redirect(`/${reportCreatorV4Base}/items-summary`)
  var firstWithComponents = items.findIndex(function (item) { return item.hasComponents })
  req.session.data['v4-add-components-index'] = firstWithComponents
  return res.redirect(`/${reportCreatorV4Base}/add-components`)
})

router.get('/pom/report-creator/v4/any-separate-components', function (req, res) {
  v4EnsureItems(req)
  res.render(reportCreatorV4View + '/any-separate-components')
})

v4Post('any-separate-components-answer', function (req, res) {
  var answer = req.session.data['any-separate-components']
  var items = v4EnsureItems(req)
  if (answer === 'yes') {
    if (items.length === 1) {
      items[0].hasComponents = true
      req.session.data['v4-items'] = items
      req.session.data['v4-add-components-index'] = 0
      return res.redirect(`/${reportCreatorV4Base}/add-components`)
    }
    return res.redirect(`/${reportCreatorV4Base}/separate-components`)
  }
  items.forEach(function (item) {
    item.hasComponents = false
    item.components = []
  })
  req.session.data['v4-items'] = items
  return res.redirect(`/${reportCreatorV4Base}/items-summary`)
})

router.get('/pom/report-creator/v4/add-components', function (req, res) {
  var items = v4EnsureItems(req)
  var componentIndexes = []
  items.forEach(function (item, i) {
    if (item.hasComponents) componentIndexes.push(i)
  })
  if (!componentIndexes.length) {
    delete req.session.data['v4-add-components-index']
    return res.redirect(`/${reportCreatorV4Base}/items-summary`)
  }

  var requested = parseInt(req.query.item, 10)
  var currentIndex
  if (!isNaN(requested) && componentIndexes.indexOf(requested) !== -1) {
    currentIndex = requested
  } else {
    currentIndex = parseInt(req.session.data['v4-add-components-index'], 10)
    if (isNaN(currentIndex) || componentIndexes.indexOf(currentIndex) === -1) {
      currentIndex = componentIndexes[0]
    }
  }
  req.session.data['v4-add-components-index'] = currentIndex

  var progressCurrent = componentIndexes.indexOf(currentIndex) + 1
  res.render(reportCreatorV4View + '/add-components', {
    currentItem: {
      index: currentIndex,
      name: items[currentIndex].name,
      components: items[currentIndex].components || []
    },
    progressCurrent: progressCurrent,
    progressTotal: componentIndexes.length
  })
})

v4Post('add-components-add', function (req, res) {
  var items = v4EnsureItems(req)
  var index = parseInt(req.body['item-index'], 10)
  var name = String(req.body['component-name'] || '').trim()
  if (!isNaN(index) && index >= 0 && index < items.length && name) {
    if (!Array.isArray(items[index].components)) items[index].components = []
    items[index].components.push({ name: name })
    items[index].hasComponents = true
    req.session.data['v4-items'] = items
    req.session.data['v4-add-components-index'] = index
  }
  delete req.session.data['component-name']
  return res.redirect(`/${reportCreatorV4Base}/add-components`)
})

router.get('/pom/report-creator/v4/add-components-remove-item', function (req, res) {
  var items = v4EnsureItems(req)
  var index = parseInt(req.query.index, 10)
  if (!isNaN(index) && index >= 0 && index < items.length) {
    items[index].hasComponents = false
    items[index].components = []
    req.session.data['v4-items'] = items
  }
  var componentIndexes = []
  items.forEach(function (item, i) {
    if (item.hasComponents) componentIndexes.push(i)
  })
  if (!componentIndexes.length) {
    delete req.session.data['v4-add-components-index']
    return res.redirect(`/${reportCreatorV4Base}/items-summary`)
  }
  var next = componentIndexes.find(function (i) { return i > index })
  req.session.data['v4-add-components-index'] = next !== undefined ? next : componentIndexes[0]
  return res.redirect(`/${reportCreatorV4Base}/add-components`)
})

router.get('/pom/report-creator/v4/add-components-remove', function (req, res) {
  var items = v4EnsureItems(req)
  var itemIndex = parseInt(req.query.item, 10)
  var compIndex = parseInt(req.query.comp, 10)
  if (!isNaN(itemIndex) && itemIndex >= 0 && itemIndex < items.length) {
    var comps = items[itemIndex].components || []
    if (!isNaN(compIndex) && compIndex >= 0 && compIndex < comps.length) {
      comps.splice(compIndex, 1)
      items[itemIndex].components = comps
      req.session.data['v4-items'] = items
    }
    req.session.data['v4-add-components-index'] = itemIndex
  }
  return res.redirect(`/${reportCreatorV4Base}/add-components`)
})

v4Post('add-components-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var currentIndex = parseInt(req.session.data['v4-add-components-index'], 10)
  var componentIndexes = []
  items.forEach(function (item, i) {
    if (item.hasComponents) componentIndexes.push(i)
  })
  var pos = componentIndexes.indexOf(currentIndex)
  if (pos !== -1 && pos < componentIndexes.length - 1) {
    req.session.data['v4-add-components-index'] = componentIndexes[pos + 1]
    return res.redirect(`/${reportCreatorV4Base}/add-components`)
  }
  delete req.session.data['v4-add-components-index']
  return res.redirect(`/${reportCreatorV4Base}/items-summary`)
})

router.get('/pom/report-creator/v4/items-summary', function (req, res) {
  res.render(reportCreatorV4View + '/items-summary', {
    items: v4EnsureItems(req)
  })
})

router.get('/pom/report-creator/v4/items-summary-remove', function (req, res) {
  var items = v4EnsureItems(req)
  var index = parseInt(req.query.index, 10)
  if (!isNaN(index) && index >= 0 && index < items.length) {
    items.splice(index, 1)
    req.session.data['v4-items'] = items
  }
  return res.redirect(`/${reportCreatorV4Base}/items-summary`)
})

router.get('/pom/report-creator/v4/items-summary-remove-component', function (req, res) {
  var items = v4EnsureItems(req)
  var itemIndex = parseInt(req.query.item, 10)
  var compIndex = parseInt(req.query.comp, 10)
  if (!isNaN(itemIndex) && itemIndex >= 0 && itemIndex < items.length) {
    var comps = items[itemIndex].components || []
    if (!isNaN(compIndex) && compIndex >= 0 && compIndex < comps.length) {
      comps.splice(compIndex, 1)
      items[itemIndex].components = comps
      if (!comps.length) items[itemIndex].hasComponents = false
      req.session.data['v4-items'] = items
    }
  }
  return res.redirect(`/${reportCreatorV4Base}/items-summary`)
})

v4Post('items-summary-answer', function (req, res) {
  var items = v4EnsureItems(req)
  if (!items.length) return res.redirect(`/${reportCreatorV4Base}/list-items`)
  return res.redirect(`/${reportCreatorV4Base}/task-list`)
})

router.get('/pom/report-creator/v4/materials', function (req, res) {
  var items = v4EnsureItems(req)
  if (!items.length) return res.redirect(`/${reportCreatorV4Base}/list-items`)
  res.render(reportCreatorV4View + '/materials', {
    items: items
  })
})

v4Post('materials-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var allowed = {
    aluminium: true,
    fibre: true,
    glass: true,
    paper: true,
    'plastic-flexible': true,
    'plastic-rigid': true,
    steel: true,
    wood: true,
    other: true
  }
  items.forEach(function (item, i) {
    if (item.hasComponents && item.components && item.components.length) {
      item.components = item.components.map(function (component, c) {
        var value = String(req.body['material-item-' + i + '-comp-' + c] || '').trim()
        if (allowed[value]) {
          component.material = value
          if (value === 'other') {
            component.materialOther = String(req.body['material-item-' + i + '-comp-' + c + '-other'] || '').trim()
          } else {
            delete component.materialOther
          }
        } else {
          delete component.material
          delete component.materialOther
        }
        return component
      })
      delete item.material
      delete item.materialOther
    } else {
      var value = String(req.body['material-item-' + i] || '').trim()
      if (allowed[value]) {
        item.material = value
        if (value === 'other') {
          item.materialOther = String(req.body['material-item-' + i + '-other'] || '').trim()
        } else {
          delete item.materialOther
        }
      } else {
        delete item.material
        delete item.materialOther
      }
    }
  })
  req.session.data['v4-items'] = items
  var idx = -1
  for (var i = 0; i < items.length; i++) {
    if (v4ItemStatus(items[i]) !== 'completed') {
      idx = i
      break
    }
  }
  if (idx < 0) return res.redirect(`/${reportCreatorV4Base}/task-list`)
  return v4StartWeightForItem(req, res, idx)
})

router.get('/pom/report-creator/v4/packaging-activity', v4RenderActivityPage)

v4Post('packaging-activity-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-activity-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  items[idx].activity = req.session.data['packaging-activity']
  if (items[idx].activity === 'marketplace') {
    items[idx].websiteAddress = String(req.session.data['website-address'] || '').trim()
  } else {
    delete items[idx].websiteAddress
  }
  req.session.data['v4-items'] = items
  return res.redirect(`/${reportCreatorV4Base}/packaging-function-v2`)
})

router.get('/pom/report-creator/v4/packaging-function', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-activity-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  res.render(reportCreatorV4View + '/packaging-function', {
    itemName: items[idx].name,
    progressCurrent: idx + 1,
    progressTotal: items.length
  })
})

v4Post('packaging-function-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-activity-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  items[idx].packagingFunction = req.session.data['packaging-function']
  req.session.data['v4-items'] = items
  return v4ContinueAfterFunction(req, res, idx)
})

router.get('/pom/report-creator/v4/packaging-function-v2', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-activity-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  // Later items already set via "Apply function to all my items"
  if (idx > 0 && items[idx].packagingFunction) {
    return v4ContinueAfterFunction(req, res, idx)
  }
  if (items[idx].packagingFunction) {
    req.session.data['packaging-function'] = items[idx].packagingFunction
  } else {
    delete req.session.data['packaging-function']
  }
  delete req.session.data['apply-function-to-all']
  res.render(reportCreatorV4View + '/packaging-function-v2', {
    itemName: items[idx].name,
    progressCurrent: idx + 1,
    progressTotal: items.length,
    showApplyToAll: items.length > 1
  })
})

v4Post('packaging-function-v2-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-activity-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  var packagingFunction = req.session.data['packaging-function']
  var applyToAll = req.session.data['apply-function-to-all'] === 'yes'
  if (applyToAll) {
    items.forEach(function (item) {
      item.packagingFunction = packagingFunction
    })
  } else {
    items[idx].packagingFunction = packagingFunction
  }
  req.session.data['v4-items'] = items
  delete req.session.data['apply-function-to-all']
  return v4ContinueAfterFunction(req, res, idx)
})

router.get('/pom/report-creator/v4/material-type', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-activity-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  res.render(reportCreatorV4View + '/material-type', {
    itemName: items[idx].name,
    progressCurrent: idx + 1,
    progressTotal: items.length
  })
})

v4Post('material-type-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-activity-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  items[idx].material = req.session.data['material-type']
  req.session.data['v4-items'] = items
  return v4AdvanceAfterMaterial(req, res)
})

router.get('/pom/report-creator/v4/component-material', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-activity-index'], 10)
  var cIdx = parseInt(req.session.data['v4-material-comp-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  var comps = items[idx].components || []
  if (isNaN(cIdx) || cIdx < 0 || cIdx >= comps.length) {
    return res.redirect(`/${reportCreatorV4Base}/material-type`)
  }
  if (comps[cIdx].material) {
    req.session.data['component-material'] = comps[cIdx].material
  } else {
    delete req.session.data['component-material']
  }
  res.render(reportCreatorV4View + '/component-material', {
    itemName: items[idx].name,
    componentName: comps[cIdx].name,
    progressCurrent: idx + 1,
    progressTotal: items.length,
    componentCurrent: cIdx + 1,
    componentTotal: comps.length
  })
})

v4Post('component-material-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-activity-index'], 10)
  var cIdx = parseInt(req.session.data['v4-material-comp-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  var comps = items[idx].components || []
  if (!isNaN(cIdx) && cIdx >= 0 && cIdx < comps.length) {
    comps[cIdx].material = req.session.data['component-material']
    items[idx].components = comps
    req.session.data['v4-items'] = items
  }
  cIdx = cIdx + 1
  if (cIdx < comps.length) {
    req.session.data['v4-material-comp-index'] = cIdx
    delete req.session.data['component-material']
    return res.redirect(`/${reportCreatorV4Base}/component-material`)
  }
  return v4AdvanceAfterMaterial(req, res)
})

function v4SectionTasks (req) {
  var items = v4EnsureItems(req)
  var base = '/' + reportCreatorV4Base
  var hasItems = items.length > 0
  var hasComponentsAnswer = items.some(function (item) {
    return item.hasComponents === true || item.hasComponents === false
  })
  var packagingListDone = hasItems && hasComponentsAnswer
  var anyMaterial = items.some(function (item) {
    return v4ItemHasMaterials(item)
  })
  var allMaterials = hasItems && items.every(function (item) {
    return v4ItemHasMaterials(item)
  })
  var anyWeight = items.some(function (item) {
    if (item.weight) return true
    return item.components && item.components.some(function (component) { return !!component.weight })
  })
  var allWeights = hasItems && items.every(function (item) {
    if (item.hasComponents && item.components && item.components.length) {
      return item.components.every(function (component) { return !!component.weight })
    }
    return !!item.weight
  })
  var materialWeightDone = allMaterials && allWeights
  var materialWeightStarted = anyMaterial || anyWeight
  var packagingTypeDone = (req.session.data['reusable'] === 'yes' || req.session.data['reusable'] === 'no') &&
    (req.session.data['medical-products'] === 'yes' || req.session.data['medical-products'] === 'no')
  var packagingTypeStarted = req.session.data['reusable'] === 'yes' || req.session.data['reusable'] === 'no' ||
    req.session.data['medical-products'] === 'yes' || req.session.data['medical-products'] === 'no' ||
    req.session.data['drinks-containers-any'] === 'yes' || req.session.data['drinks-containers-any'] === 'no'
  var supplyUseDone = items.length > 0 && items.every(function (item) {
    return !!item.activity && !!item.packagingFunction
  })
  var supplyUseStarted = items.some(function (item) {
    return !!item.activity || !!item.packagingFunction
  })

  function status (done, started, canStart) {
    if (done) return 'completed'
    if (!canStart) return 'cannot-start-yet'
    if (started) return 'in-progress'
    return 'not-started'
  }

  return [
    {
      id: 'packaging-list',
      name: 'Packaging list',
      href: base + (hasItems ? '/items-summary' : '/list-items'),
      status: status(packagingListDone, hasItems, true)
    },
    {
      id: 'packaging-type',
      name: 'Packaging type',
      href: packagingListDone ? base + '/reusable' : null,
      status: status(packagingTypeDone, packagingTypeStarted, packagingListDone)
    },
    {
      id: 'material-and-weight',
      name: 'Material and weight',
      href: packagingTypeDone ? base + '/materials' : null,
      status: status(materialWeightDone, materialWeightStarted, packagingTypeDone)
    },
    {
      id: 'supply-use-recyclability',
      name: 'Supply, use and recyclability',
      href: materialWeightDone ? base + '/packaging-activity' : null,
      status: status(supplyUseDone, supplyUseStarted, materialWeightDone)
    }
  ]
}

router.get('/pom/report-creator/v4/task-list', function (req, res) {
  var tasks = v4SectionTasks(req)
  var doneCount = tasks.filter(function (task) { return task.status === 'completed' }).length
  res.render(reportCreatorV4View + '/task-list', {
    tasks: tasks,
    doneCount: doneCount
  })
})

router.get('/pom/report-creator/v4/task-list-start', function (req, res) {
  var idx = parseInt(req.query.item, 10)
  return v4StartItemReporting(req, res, idx)
})

v4Post('task-list-answer', function (req, res) {
  var tasks = v4SectionTasks(req)
  var next = tasks.find(function (task) { return task.status !== 'completed' && task.href })
  if (!next) return res.redirect(`/${reportCreatorV4Base}/confirmation`)
  return res.redirect(next.href)
})

router.get('/pom/report-creator/v4/item-weight', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-current-item-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  res.render(reportCreatorV4View + '/item-weight', {
    itemName: items[idx].name,
    progressCurrent: idx + 1,
    progressTotal: items.length,
    isDrinksContainer: !!items[idx].isDrinksContainer
  })
})

v4Post('item-weight-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-current-item-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  var weight = v4ReadWeight(req.session.data)
  items[idx].weight = weight.weight
  items[idx].weightPerUnit = weight.weightPerUnit
  items[idx].weightUnits = weight.weightUnits
  items[idx].weightMode = weight.weightMode
  if (items[idx].isDrinksContainer) {
    items[idx].drinksUnits = String(req.session.data['drinks-units'] || '').trim()
  }
  req.session.data['v4-items'] = items
  return res.redirect(`/${reportCreatorV4Base}/check-answers`)
})

router.get('/pom/report-creator/v4/component-weight', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-current-item-index'], 10)
  var cIdx = parseInt(req.session.data['v4-weight-comp-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  var comps = items[idx].components || []
  if (isNaN(cIdx) || cIdx < 0 || cIdx >= comps.length) {
    return res.redirect(`/${reportCreatorV4Base}/item-weight`)
  }
  res.render(reportCreatorV4View + '/component-weight', {
    itemName: items[idx].name,
    componentName: comps[cIdx].name,
    progressCurrent: idx + 1,
    progressTotal: items.length,
    componentCurrent: cIdx + 1,
    componentTotal: comps.length
  })
})

v4Post('component-weight-answer', function (req, res) {
  return v4HandleComponentWeightAnswer(req, res, 'component-weight')
})

router.get('/pom/report-creator/v4/component-weight-v2', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-current-item-index'], 10)
  var cIdx = parseInt(req.session.data['v4-weight-comp-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  var comps = items[idx].components || []
  if (isNaN(cIdx) || cIdx < 0 || cIdx >= comps.length) {
    return res.redirect(`/${reportCreatorV4Base}/item-weight`)
  }
  req.session.data['weight-mode'] = 'unit'
  req.session.data['weight-unit'] = comps[cIdx].weightUnit || 'g'
  if (comps[cIdx].weightPerUnit && !req.session.data['weight-per-unit']) {
    req.session.data['weight-per-unit'] = comps[cIdx].weightPerUnit
  }
  if (comps[cIdx].weightUnits && !req.session.data['weight-units-count']) {
    req.session.data['weight-units-count'] = comps[cIdx].weightUnits
  }
  res.render(reportCreatorV4View + '/component-weight-v2', {
    itemName: items[idx].name,
    componentName: comps[cIdx].name,
    progressCurrent: idx + 1,
    progressTotal: items.length,
    componentCurrent: cIdx + 1,
    componentTotal: comps.length,
    weightUnit: comps[cIdx].weightUnit || 'g'
  })
})

v4Post('component-weight-v2-answer', function (req, res) {
  req.session.data['weight-mode'] = 'unit'
  return v4HandleComponentWeightAnswer(req, res, 'component-weight-v2')
})

router.get('/pom/report-creator/v4/check-answers', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-current-item-index'], 10)
  if (isNaN(idx) || idx < 0 || idx >= items.length) {
    return res.redirect(`/${reportCreatorV4Base}/task-list`)
  }
  var totalPackagingWeight = v4TotalPackagingWeight(items)
  res.render(reportCreatorV4View + '/check-answers', {
    currentItem: items[idx],
    progressCurrent: idx + 1,
    progressTotal: items.length,
    totalPackagingWeight: totalPackagingWeight,
    exceedsSmallProducerThreshold: totalPackagingWeight > 50000
  })
})

router.get('/pom/report-creator/v4/check-answers-remove', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-current-item-index'], 10)
  if (!isNaN(idx) && idx >= 0 && idx < items.length) {
    items.splice(idx, 1)
    req.session.data['v4-items'] = items
  }
  delete req.session.data['v4-current-item-index']
  return res.redirect(`/${reportCreatorV4Base}/task-list`)
})

router.get('/pom/report-creator/v4/check-answers-remove-component', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-current-item-index'], 10)
  var compIndex = parseInt(req.query.comp, 10)
  if (!isNaN(idx) && idx >= 0 && idx < items.length) {
    var comps = items[idx].components || []
    if (!isNaN(compIndex) && compIndex >= 0 && compIndex < comps.length) {
      comps.splice(compIndex, 1)
      items[idx].components = comps
      if (!comps.length) items[idx].hasComponents = false
      req.session.data['v4-items'] = items
    }
  }
  return res.redirect(`/${reportCreatorV4Base}/check-answers`)
})

v4Post('check-answers-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var idx = parseInt(req.session.data['v4-current-item-index'], 10)
  if (!isNaN(idx) && idx >= 0 && idx < items.length) {
    items[idx].done = true
    req.session.data['v4-items'] = items
  }
  return res.redirect(`/${reportCreatorV4Base}/task-list`)
})

function v4TotalPackagingWeight (items) {
  return items.reduce(function (sum, item) {
    if (item.hasComponents && item.components && item.components.length) {
      return sum + item.components.reduce(function (compSum, component) {
        return compSum + (parseFloat(component.weight) || 0)
      }, 0)
    }
    return sum + (parseFloat(item.weight) || 0)
  }, 0)
}

v4Get('confirmation')

v4Get('medical-products')

function v4ContinueAfterMedical (req, res) {
  return res.redirect(`/${reportCreatorV4Base}/materials`)
}

v4Post('medical-products-answer', function (req, res) {
  if (req.session.data['medical-products'] === 'yes') {
    req.session.data['is-medical'] = true
    return res.redirect(`/${reportCreatorV4Base}/which-items-medical`)
  }
  req.session.data['is-medical'] = false
  var items = v4EnsureItems(req)
  items.forEach(function (item) {
    item.isMedical = false
    item.medicalRequiredRed = false
  })
  req.session.data['v4-items'] = items
  return v4ContinueAfterMedical(req, res)
})

router.get('/pom/report-creator/v4/which-items-medical', function (req, res) {
  var items = v4EnsureItems(req)
  if (!items.length) return res.redirect(`/${reportCreatorV4Base}/list-items`)
  var allSelected = items.length > 0 && items.every(function (item) { return item.isMedical })
  res.render(reportCreatorV4View + '/which-items-medical', {
    items: items,
    allSelected: allSelected
  })
})

v4Post('which-items-medical-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var raw = req.body['medical-items']
  var list = !raw ? [] : (Array.isArray(raw) ? raw : [raw])
  var all = list.indexOf('all') !== -1
  var selected = v4NormaliseSelectedIndexes(raw)
  items.forEach(function (item, i) {
    item.isMedical = all || selected.indexOf(i) !== -1
  })
  req.session.data['v4-items'] = items
  req.session.data['is-medical'] = items.some(function (item) { return item.isMedical })
  return res.redirect(`/${reportCreatorV4Base}/medical-required-red`)
})

v4Get('medical-required-red')

v4Post('medical-required-red-answer', function (req, res) {
  if (req.session.data['medical-required-red'] === 'yes') {
    req.session.data['recyclability-result'] = 'amber-medical'
    return res.redirect(`/${reportCreatorV4Base}/which-items-medical-required-red`)
  }
  var items = v4EnsureItems(req)
  items.forEach(function (item) {
    item.medicalRequiredRed = false
  })
  req.session.data['v4-items'] = items
  return v4ContinueAfterMedical(req, res)
})

router.get('/pom/report-creator/v4/which-items-medical-required-red', function (req, res) {
  var items = v4EnsureItems(req)
  if (!items.length) return res.redirect(`/${reportCreatorV4Base}/list-items`)
  var selectableItems = items
    .map(function (item, index) { return { item: item, index: index } })
    .filter(function (entry) { return entry.item.isMedical })
  if (!selectableItems.length) {
    selectableItems = items.map(function (item, index) { return { item: item, index: index } })
  }
  var allSelected = selectableItems.length > 0 && selectableItems.every(function (entry) {
    return entry.item.medicalRequiredRed
  })
  res.render(reportCreatorV4View + '/which-items-medical-required-red', {
    selectableItems: selectableItems,
    allSelected: allSelected
  })
})

v4Post('which-items-medical-required-red-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var raw = req.body['medical-required-red-items']
  var list = !raw ? [] : (Array.isArray(raw) ? raw : [raw])
  var all = list.indexOf('all') !== -1
  var selected = v4NormaliseSelectedIndexes(raw)
  var medicalOnly = items.some(function (item) { return item.isMedical })
  items.forEach(function (item, i) {
    if (all) {
      item.medicalRequiredRed = medicalOnly ? !!item.isMedical : true
    } else {
      item.medicalRequiredRed = selected.indexOf(i) !== -1
    }
  })
  req.session.data['v4-items'] = items
  return v4ContinueAfterMedical(req, res)
})

v4Get('reusable')

function v4ContinueAfterReusable (req, res) {
  var items = v4EnsureItems(req)
  var idx = -1
  for (var i = 0; i < items.length; i++) {
    if (v4ItemStatus(items[i]) !== 'completed') {
      idx = i
      break
    }
  }
  if (idx < 0) return res.redirect(`/${reportCreatorV4Base}/task-list`)
  return v4StartItemReporting(req, res, idx)
}

v4Post('reusable-answer', function (req, res) {
  if (req.session.data['reusable'] === 'yes') {
    return res.redirect(`/${reportCreatorV4Base}/which-items-reusable`)
  }
  var items = v4EnsureItems(req)
  items.forEach(function (item) {
    item.isReusable = false
  })
  req.session.data['v4-items'] = items
  return v4ContinueAfterReusable(req, res)
})

router.get('/pom/report-creator/v4/which-items-reusable', function (req, res) {
  var items = v4EnsureItems(req)
  if (!items.length) return res.redirect(`/${reportCreatorV4Base}/list-items`)
  var allSelected = items.length > 0 && items.every(function (item) { return item.isReusable })
  res.render(reportCreatorV4View + '/which-items-reusable', {
    items: items,
    allSelected: allSelected
  })
})

v4Post('which-items-reusable-answer', function (req, res) {
  var items = v4EnsureItems(req)
  var raw = req.body['reusable-items']
  var list = !raw ? [] : (Array.isArray(raw) ? raw : [raw])
  var all = list.indexOf('all') !== -1
  var selected = v4NormaliseSelectedIndexes(raw)
  items.forEach(function (item, i) {
    item.isReusable = all || selected.indexOf(i) !== -1
  })
  req.session.data['v4-items'] = items
  return v4ContinueAfterReusable(req, res)
})

module.exports = router
