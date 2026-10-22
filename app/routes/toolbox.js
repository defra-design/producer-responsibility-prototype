const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()
const {
  getMergedEntries,
  updateRedraftValue,
  isRedraftDirtyInGit
} = require('../lib/error-codes-resx')

function isHeroku () {
  return Boolean(process.env.DYNO)
}

function rejectIfHeroku (request, response, next) {
  if (!isHeroku()) {
    return next()
  }
  response.status(403).json({
    error: 'Editor unavailable. This tool only works on a local prototype.'
  })
}

router.get('/error-message-editor', function (request, response) {
  if (isHeroku()) {
    return response.render('toolbox/error-message-editor-unavailable')
  }

  response.render('toolbox/error-message-editor', {
    entriesJson: JSON.stringify(getMergedEntries()),
    redraftDirty: isRedraftDirtyInGit()
  })
})

router.get('/error-message-editor/status', rejectIfHeroku, function (request, response) {
  response.json({
    dirty: isRedraftDirtyInGit()
  })
})

router.post('/error-message-editor/save', rejectIfHeroku, function (request, response) {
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
