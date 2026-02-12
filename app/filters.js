//
// For guidance on how to create filters see:
// https://prototype-kit.service.gov.uk/docs/filters
//

const govukPrototypeKit = require('govuk-prototype-kit')
const addFilter = govukPrototypeKit.views.addFilter

// Reverse an array (newest first when used with report-creator previous results)
addFilter('reverse', (arr) => Array.isArray(arr) ? [...arr].reverse() : [])

