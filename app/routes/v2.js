
const version = 'v2'
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

// Handle payment method selection from how-to-pay page
router.post('/${version}/pay-form', function(request, response) {
    var howToPay = request.session.data['howToPay']
    
    if (howToPay === "transfer") {
        return response.redirect(`/${version}/registration/pay-bank-transfer`)
    }
    if (howToPay === "online") {
        return response.redirect(`/${version}/registration/pay-online`)
    }
    // Default to pay by phone
    return response.redirect(`/${version}/registration/pay-by-phone`)
})

// Handle submit organisation files decision from summary-of-uploads page
router.post('/${version}/submit-org-files', function(request, response) {
    var submitOrgFiles = request.session.data['submitOrgFiles']
    
    if (submitOrgFiles === "yes") {
        return response.redirect(`/${version}/registration/declaration`)
    }
    // User chose not to submit now, return to registration home
    return response.redirect(`/${version}/registration/`)
})
