const version = '3r'
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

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
        // Registered with Companies House - go to enter CH number
        return response.redirect(`/${version}/enrolment/companies-house-number`)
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
    // Continue to name page
    return response.redirect(`/${version}/enrolment/your-name`)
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

module.exports = router
