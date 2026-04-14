
const version = 'v2'
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

router.get('/sign-in', function (request, response) {
  return response.render('v2/sign-in')
})

router.post('/sign-in-answer', function (request, response) {
  return response.redirect('/v2')
})

// Helper function to check if validation is enabled
function isValidationEnabled(request) {
    return request.session.data['errorValidation'] === 'on'
}

// Handle payment method selection from how-to-pay page
router.post('/pay-form', function(request, response) {
    var howToPay = request.session.data['howToPay']
    
    // Validation: check if a radio option was selected (only if validation is enabled)
    if (isValidationEnabled(request) && !howToPay) {
        request.session.data['howToPayError'] = true
        return response.redirect(`/${version}/registration/how-to-pay`)
    }
    
    // Clear any previous error
    request.session.data['howToPayError'] = false
    
    if (howToPay === "transfer") {
        request.session.data['howToPay'] = ''
        return response.redirect(`/${version}/registration/pay-bank-transfer`)
    }
    if (howToPay === "online") {
        request.session.data['howToPay'] = ''
        return response.redirect(`/${version}/registration/pay-online`)
    }
    // Default to pay by phone
    request.session.data['howToPay'] = ''
    return response.redirect(`/${version}/registration/pay-by-phone`)
})

// Handle submit organisation files decision from summary-of-uploads page
router.post('/submit-org-files', function(request, response) {
    var submitOrgFiles = request.session.data['submitOrgFiles']
    
    // Validation: check if a radio option was selected (only if validation is enabled)
    if (isValidationEnabled(request) && !submitOrgFiles) {
        // Store error in session and redirect back
        request.session.data['submitOrgFilesError'] = true
        return response.redirect(`/${version}/registration/summary-of-uploads`)
    }
    
    // Clear any previous error
    request.session.data['submitOrgFilesError'] = false
    
    if (submitOrgFiles === "yes") {
        request.session.data['submitOrgFiles'] = ''
        return response.redirect(`/${version}/registration/declaration`)
    }

    if (submitOrgFiles === "no") {
        request.session.data['submitOrgFiles'] = ''
        return response.redirect(`/${version}/registration/task-list`)
    }
})

module.exports = router
