//
// For guidance on how to create filters see:
// https://prototype-kit.service.gov.uk/docs/filters
//

const govukPrototypeKit = require('govuk-prototype-kit')
const addFilter = govukPrototypeKit.views.addFilter

// Reverse an array (newest first when used with report-creator previous results)
addFilter('reverse', (arr) => Array.isArray(arr) ? [...arr].reverse() : [])

// Today's date formatted as "D MMMM YYYY" (e.g. 12 February 2026)
addFilter('today', () => {
  const now = new Date()
  const day = now.getDate()
  const month = now.toLocaleString('en-GB', { month: 'long' })
  const year = now.getFullYear()
  return `${day} ${month} ${year}`
})

