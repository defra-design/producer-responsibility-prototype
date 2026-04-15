const https = require('https')

const version = 'testing'
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

/**
 * Live public register CSV (Defra “download this report” URL).
 * Override with env PUBLIC_REGISTER_PRODUCERS_URL when a newer snapshot is published.
 */
var producerRegisterCsvUrl =
  process.env.PUBLIC_REGISTER_PRODUCERS_URL ||
  'https://report-packaging-data.defra.gov.uk/public-register/report' +
  '?fileName=2026/Public_Register_Producers_14_April_2026.csv&type=public-register-producers'

// Add your routes here

router.get('/epr-producer-public-register', function (request, response) {
  return response.render('testing/epr-producer-public-register', {
    publicRegisterCsvUrl: producerRegisterCsvUrl
  })
})

/** Proxy CSV so the testing dashboard can load it same-origin (avoids browser CORS). */
router.get('/producer-register-csv-proxy', function (request, response) {
  var upstreamUrl = new URL(producerRegisterCsvUrl)
  const upstreamOptions = {
    hostname: upstreamUrl.hostname,
    path: upstreamUrl.pathname + upstreamUrl.search,
    headers: {
      'Cache-Control': 'no-cache',
      Pragma: 'no-cache'
    }
  }
  https
    .get(upstreamOptions, function (upstream) {
      if (upstream.statusCode !== 200) {
        response.status(502).send('Could not fetch public register from upstream')
        upstream.resume()
        return
      }
      response.setHeader('Content-Type', 'text/csv; charset=utf-8')
      response.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate')
      response.setHeader('Pragma', 'no-cache')
      upstream.pipe(response)
    })
    .on('error', function () {
      response.status(502).send('Could not fetch public register')
    })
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
