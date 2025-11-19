const version = 'testing'
const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here

router.post('/pay-form', function(request, response) {

	var howToPay = request.session.data['howToPay']
	if (howToPay == "transfer"){
		response.redirect(`/${version}/registration/pay-bank-transfer`)
	}
	if (howToPay == "online"){
		response.redirect(`/${version}/registration/pay-online`)
	} else {
		response.redirect(`/${version}/registration/pay-by-phone`)
	}
})

router.post('/reg-update', function(request, response) {

	var howToPay = request.session.data['regUpdate']
	if (howToPay == "regUpdate"){
		response.redirect(`/${version}/registration/scheme-reg-details`)
	} else {
		response.redirect(`/${version}/registration/scheme-reg-details`)
	}
})