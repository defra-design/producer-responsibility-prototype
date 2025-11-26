const version = '3r'
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

// Handle compliance scheme branching
router.post('/enrolment/compliance-scheme-answer', function(request, response) {
    var usingComplianceScheme = request.session.data['using-compliance-scheme']
    
    if (usingComplianceScheme === "yes") {
        return response.redirect(`/${version}/enrolment/compliance-scheme-name`)
    }
    // If no, go directly to account home
    return response.redirect(`/${version}/account-home`)
})

module.exports = router
