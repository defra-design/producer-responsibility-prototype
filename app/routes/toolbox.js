const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()
const {
  getMergedEntries,
  updateRedraftValue,
  isRedraftDirtyInGit
} = require('../lib/error-codes-resx')

router.get('/error-message-editor', function (request, response) {
  response.render('toolbox/error-message-editor', {
    entriesJson: JSON.stringify(getMergedEntries()),
    redraftDirty: isRedraftDirtyInGit()
  })
})

router.get('/error-message-editor/status', function (request, response) {
  response.json({
    dirty: isRedraftDirtyInGit()
  })
})

router.post('/error-message-editor/save', function (request, response) {
  const name = request.body && request.body.name
  const value = request.body && request.body.value

  if (typeof name !== 'string' || name.length === 0) {
    return response.status(400).json({ error: 'Missing name' })
  }
  if (typeof value !== 'string') {
    return response.status(400).json({ error: 'Missing value' })
  }

  try {
    const entry = updateRedraftValue(name, value)
    response.json({
      ok: true,
      entry,
      dirty: isRedraftDirtyInGit()
    })
  } catch (err) {
    response.status(err.statusCode || 500).json({
      error: err.message || 'Unable to save'
    })
  }
})

module.exports = router
