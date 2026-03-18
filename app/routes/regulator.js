/**
 * Regulator service routes – RPD (Report Packaging Data).
 * Assign and track cases, submissions, investigations; view producers, obligations, payments; run reports.
 * Mounted at /3r/regulator
 */
const express = require('express')
const version = '3r'
const regulatorDataDefaults = require('../data/regulator-data-defaults.js')
// Use express.Router() — not setupRouter() — so this router is only mounted under /3r/regulator
const router = express.Router()

// Ensure regulator default data is in session for regulator routes
function ensureRegulatorData (req, res, next) {
  const data = req.session.data || {}
  let merged = false
  for (const key of Object.keys(regulatorDataDefaults)) {
    if (data[key] === undefined) {
      data[key] = regulatorDataDefaults[key]
      merged = true
    }
  }
  if (merged) req.session.data = data
  next()
}

router.use(ensureRegulatorData)

// ------------------------------------------
// Dashboard (regulator home)
// ------------------------------------------
router.get('/', function (req, res) {
  res.redirect(`/${version}/regulator/dashboard`)
})

const regulatorViews = '3r/regulator/v1'

router.get('/dashboard', function (req, res) {
  res.render(regulatorViews + '/dashboard')
})

// ------------------------------------------
// Producers list & search
// ------------------------------------------
router.get('/producers', function (req, res) {
  res.render(regulatorViews + '/producers')
})

router.get('/producers/:id', function (req, res) {
  const producers = req.session.data['regulator-producers'] || []
  const producer = producers.find(p => p.id === req.params.id)
  if (!producer) return res.status(404).render(regulatorViews + '/not-found')
  res.render(regulatorViews + '/producer-detail', { producerId: req.params.id, producer: producer })
})

// ------------------------------------------
// Cases (assign & track)
// ------------------------------------------
router.get('/cases', function (req, res) {
  res.render(regulatorViews + '/cases')
})

router.get('/cases/:id', function (req, res) {
  const cases = req.session.data['regulator-cases'] || []
  const caseItem = cases.find(c => c.id === req.params.id)
  if (!caseItem) return res.status(404).render(regulatorViews + '/not-found')
  res.render(regulatorViews + '/case-detail', { caseId: req.params.id, caseItem: caseItem })
})

// ------------------------------------------
// Submissions (versions, resubmissions, decisions)
// ------------------------------------------
router.get('/submissions', function (req, res) {
  res.render(regulatorViews + '/submissions')
})

router.get('/submissions/:id', function (req, res) {
  const submissions = req.session.data['regulator-submissions'] || []
  const submission = submissions.find(s => s.id === req.params.id)
  if (!submission) return res.status(404).render(regulatorViews + '/not-found')
  res.render(regulatorViews + '/submission-detail', { submissionId: req.params.id, submission: submission })
})

// ------------------------------------------
// Obligations & PRN (recycling evidence)
// ------------------------------------------
router.get('/obligations', function (req, res) {
  res.render(regulatorViews + '/obligations')
})

// ------------------------------------------
// Payments (registration, disposal, other)
// ------------------------------------------
router.get('/payments', function (req, res) {
  res.render(regulatorViews + '/payments')
})

// ------------------------------------------
// Reports (submissions, compliance, scheme outcomes)
// ------------------------------------------
router.get('/reports', function (req, res) {
  res.render(regulatorViews + '/reports')
})

module.exports = router
