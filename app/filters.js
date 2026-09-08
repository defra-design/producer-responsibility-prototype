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

function insertItemAfterVerb (rest, item) {
  const match = String(rest || '').match(/^(\S+(?: or \S+)?) (.+)$/)
  if (match) return match[1] + ' ' + item + ' ' + match[2]
  return rest + ' ' + item
}

function v5SingleItemHeading (whichHeading, itemName) {
  if (!itemName) return whichHeading
  const item = '‘' + String(itemName).trim() + '’'
  const stripped = String(whichHeading || '').trim().replace(/\?+$/, '')

  const patterns = [
    [/^Which of your items have (.+)$/i, (rest) => 'Does ' + item + ' have ' + rest + '?'],
    [/^Which of your items contain (.+)$/i, (rest) => 'Does ' + item + ' contain ' + rest + '?'],
    [/^Which of your items are (.+)$/i, (rest) => 'Is ' + item + ' ' + rest + '?'],
    [/^Which of your packaged goods do you (.+)$/i, (rest) => 'Do you ' + insertItemAfterVerb(rest, item) + '?'],
    [/^Which of your packaged goods are (.+)$/i, (rest) => 'Is ' + item + ' ' + rest + '?'],
    [/^Which of your packaging do you (.+)$/i, (rest) => 'Do you ' + insertItemAfterVerb(rest, item) + '?'],
    [/^Which of your packaging cannot be (.+)$/i, (rest) => 'Can ' + item + ' not be ' + rest + '?'],
    [/^Which of your packaging can be (.+)$/i, (rest) => 'Can ' + item + ' be ' + rest + '?'],
    [/^Which of your packaging groups (.+)$/i, (rest) => 'Does ' + item + ' group ' + rest + '?'],
    [/^Which of your packaging contains (.+)$/i, (rest) => 'Does ' + item + ' contain ' + rest + '?'],
    [/^Which of your packaging is (.+)$/i, (rest) => 'Is ' + item + ' ' + rest + '?']
  ]

  for (let i = 0; i < patterns.length; i++) {
    const match = stripped.match(patterns[i][0])
    if (match) return patterns[i][1](match[1])
  }

  return String(whichHeading || '')
}

function v5WhichSingle (whichEntries, whichHeading) {
  const list = Array.isArray(whichEntries) ? whichEntries : []
  if (list.length !== 1) {
    return {
      singleItemName: '',
      yesValue: '0',
      pageHeading: whichHeading
    }
  }

  const entry = list[0] || {}
  let singleItemName = ''
  let yesValue = '0'
  if (entry.item) {
    singleItemName = entry.item.name
    yesValue = String(entry.index)
  } else if (entry.label) {
    singleItemName = entry.label
    yesValue = entry.value
  } else if (entry.name) {
    singleItemName = entry.name
    yesValue = '0'
  }

  return {
    singleItemName: singleItemName,
    yesValue: yesValue,
    pageHeading: v5SingleItemHeading(whichHeading, singleItemName)
  }
}

addFilter('v5SingleItemHeading', v5SingleItemHeading)
addFilter('v5WhichSingle', v5WhichSingle)
