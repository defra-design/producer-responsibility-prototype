/**
 * Regulator Environment Platform (v2) – single trusted regulatory workspace.
 * Mounted at /3r/regulator/v2
 * Dashboard, Organisations, Cases & Investigations, Obligations, Risk & Analytics,
 * System Activity, Reporting & Insights, Data Governance.
 */
const express = require('express')
const version = '3r'
const regulatorV2Data = require('../data/regulator-v2-data-defaults.js')
// Use express.Router() — not setupRouter() — so this router is only mounted under /3r/regulator/v2
const router = express.Router()

function ensureRegulatorV2Data (req, res, next) {
  const data = req.session.data || {}
  let merged = false
  for (const key of Object.keys(regulatorV2Data)) {
    if (data[key] === undefined) {
      data[key] = regulatorV2Data[key]
      merged = true
    }
  }
  if (merged) req.session.data = data
  next()
}

router.use(ensureRegulatorV2Data)

const v2Views = '3r/regulator/v2'

// ------------------------------------------
// Unified Regulator Dashboard
// ------------------------------------------
router.get('/', function (req, res) {
  res.redirect(`/${version}/regulator/v2/dashboard`)
})

router.get('/dashboard', function (req, res) {
  res.render(v2Views + '/dashboard')
})

// ------------------------------------------
// Organisations → Organisation Intelligence Profile
// ------------------------------------------
router.get('/organisations', function (req, res) {
  res.render(v2Views + '/organisations')
})

router.get('/organisations/:id', function (req, res) {
  const profiles = req.session.data['regulator-v2-organisation-profiles'] || []
  const baseProducers = req.session.data['regulator-producers'] || []
  const profile = profiles.find(p => p.id === req.params.id)
  const producer = baseProducers.find(p => p.id === req.params.id)
  const organisation = profile || producer
  if (!organisation) return res.status(404).render(v2Views + '/not-found')
  res.render(v2Views + '/organisation-profile', { organisationId: req.params.id, organisation: organisation, profile: profile })
})

// ------------------------------------------
// Cases & Investigations (Kanban)
// ------------------------------------------
router.get('/cases', function (req, res) {
  res.render(v2Views + '/cases')
})

router.get('/cases/:id', function (req, res) {
  const kanban = req.session.data['regulator-v2-kanban-cases'] || {}
  const allCases = [].concat(kanban.new || [], kanban.underReview || [], kanban.investigation || [], kanban.enforcement || [], kanban.closed || [])
  const caseItem = allCases.find(c => c.id === req.params.id)
  if (!caseItem) return res.status(404).render(v2Views + '/not-found')
  res.render(v2Views + '/case-detail', { caseId: req.params.id, caseItem: caseItem })
})

// ------------------------------------------
// Obligations Monitoring
// ------------------------------------------
router.get('/obligations', function (req, res) {
  res.render(v2Views + '/obligations')
})

// ------------------------------------------
// Risk & Analytics
// ------------------------------------------
router.get('/risk-analytics', function (req, res) {
  const data = req.session.data || {}
  let trendYoy = data['regulator-v2-compliance-trend-yoy']
  if (!trendYoy || typeof trendYoy !== 'object' || Object.keys(trendYoy).length === 0) {
    trendYoy = regulatorV2Data['regulator-v2-compliance-trend-yoy'] || {}
    data['regulator-v2-compliance-trend-yoy'] = trendYoy
    req.session.data = data
  }
  const trendYoyJson = JSON.stringify(trendYoy)
  const riskIndicatorsTrend = data['regulator-v2-risk-indicators-trend'] || []
  const riskIndicatorsTrendJson = JSON.stringify(riskIndicatorsTrend)
  const riskScoresRaw = data['regulator-v2-risk-scores'] || []
  const riskScores = riskScoresRaw.slice().sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 10)
  res.render(v2Views + '/risk-analytics', {
    trendYoy,
    trendYoyJson,
    riskIndicatorsTrend,
    riskIndicatorsTrendJson,
    riskScores
  })
})

// ------------------------------------------
// System Activity
// ------------------------------------------
router.get('/system-activity', function (req, res) {
  res.render(v2Views + '/system-activity')
})

// ------------------------------------------
// Reporting & Insights
// ------------------------------------------
router.get('/reporting', function (req, res) {
  res.render(v2Views + '/reporting')
})

// ------------------------------------------
// Data Governance
// ------------------------------------------
router.get('/data-governance', function (req, res) {
  res.render(v2Views + '/data-governance')
})

router.get('/not-found', function (req, res) {
  res.status(404).render(v2Views + '/not-found')
})

module.exports = router
